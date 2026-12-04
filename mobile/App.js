import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert,
  BackHandler, ActivityIndicator, Modal, Switch, KeyboardAvoidingView, Platform, StatusBar,
} from 'react-native';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const ENVS_KEY = 'kibana_envs_v2';
const DESKTOP_KEY = 'kibana_desktop_layout';
const credKey = (id) => `cred_${id}`;

const C = {
  bg: '#0B0F14', card: '#151B23', border: '#243041', text: '#E6EDF3',
  dim: '#8B98A9', accent: '#36B9A9', danger: '#E5534B',
};

const TABS = [
  { key: 'home', label: 'Home', path: '/app/home' },
  { key: 'dash', label: 'Dashboards', path: '/app/dashboards' },
  { key: 'disc', label: 'Discover', path: '/app/discover' },
  { key: 'vis', label: 'Visualize', path: '/app/visualize' },
];
const MORE = [
  { label: 'Dev Tools', path: '/app/dev_tools#/console' },
  { label: 'Alerts and rules', path: '/app/management/insightsAndAlerting/triggersActions/rules' },
  { label: 'Maps', path: '/app/maps' },
  { label: 'Observability', path: '/app/observability' },
  { label: 'Stack Management', path: '/app/management' },
];

function normalizeUrl(u) {
  let s = (u || '').trim();
  if (!s) return '';
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  return s.replace(/\/+$/, '');
}

async function loadEnvs() {
  try {
    const raw = await AsyncStorage.getItem(ENVS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
async function saveEnvs(list) {
  await AsyncStorage.setItem(ENVS_KEY, JSON.stringify(list));
}
async function loadCred(id) {
  try {
    const raw = await SecureStore.getItemAsync(credKey(id));
    return raw ? JSON.parse(raw) : { username: '', password: '' };
  } catch { return { username: '', password: '' }; }
}

// ---------- Auto-login script injected into Kibana ----------
function autoLoginScript(cred) {
  const u = JSON.stringify(cred.username || '');
  const p = JSON.stringify(cred.password || '');
  return `
(function(){
  var U=${u}, P=${p};
  if(!U||!P) return;
  function setVal(el,v){
    var proto=Object.getPrototypeOf(el);
    var d=Object.getOwnPropertyDescriptor(proto,'value');
    if(d&&d.set){d.set.call(el,v);}else{el.value=v;}
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function tries(){ try{return parseInt(sessionStorage.getItem('km_login_tries')||'0',10);}catch(e){return 0;} }
  function bump(){ try{sessionStorage.setItem('km_login_tries',String(tries()+1));}catch(e){} }
  var n=0;
  var t=setInterval(function(){
    n++; if(n>60){clearInterval(t);return;}
    // Kibana login selector: choose username/password card
    var card=document.querySelector('[data-test-subj^="loginCard-basic"]');
    if(card && !document.querySelector('input[name="password"]')){ card.click(); return; }
    var user=document.querySelector('input[name="username"], [data-test-subj="loginUsername"]');
    var pass=document.querySelector('input[name="password"], [data-test-subj="loginPassword"]');
    if(user&&pass){
      if(tries()>=2){ clearInterval(t); window.ReactNativeWebView&&window.ReactNativeWebView.postMessage('login_failed'); return; }
      setVal(user,U); setVal(pass,P);
      var btn=document.querySelector('[data-test-subj="loginSubmit"], button[type="submit"]');
      setTimeout(function(){ bump(); if(btn){btn.click();}else if(pass.form){pass.form.requestSubmit?pass.form.requestSubmit():pass.form.submit();} },300);
      clearInterval(t);
    } else if(location.pathname.indexOf('/login')<0 && document.querySelector('[data-test-subj="kibanaChrome"], .euiHeader')){
      try{sessionStorage.removeItem('km_login_tries');}catch(e){}
      clearInterval(t);
    }
  },500);
})();
true;`;
}

const desktopScript = `
(function(){
  function apply(){
    var m=document.querySelector('meta[name="viewport"]');
    if(!m){m=document.createElement('meta');m.name='viewport';(document.head||document.documentElement).appendChild(m);}
    m.setAttribute('content','width=1280, initial-scale=0.3, maximum-scale=5, user-scalable=yes');
  }
  apply(); document.addEventListener('DOMContentLoaded',apply);
})();
true;`;

// ---------- Environment list ----------
function EnvList({ envs, onConnect, onAdd, onEdit, onRemove }) {
  return (
    <SafeAreaView style={s.screen}>
      <Text style={s.title}>Kibana Mobile</Text>
      <Text style={s.sub}>Apna environment chunein</Text>
      <FlatList
        data={envs}
        keyExtractor={(e) => e.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListEmptyComponent={<Text style={[s.sub, { marginTop: 40 }]}>Abhi koi environment nahi. Neeche "Add environment" dabayein.</Text>}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text style={s.cardTitle}>{item.name}</Text>
            <Text style={s.cardUrl} numberOfLines={1}>{item.url}</Text>
            <View style={s.row}>
              <TouchableOpacity style={[s.btn, { flex: 1 }]} onPress={() => onConnect(item)}>
                <Text style={s.btnText}>Connect</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s.btnGhost} onPress={() => onEdit(item)}>
                <Text style={s.ghostText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s.btnGhost} onPress={() => onRemove(item)}>
                <Text style={[s.ghostText, { color: C.danger }]}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <TouchableOpacity style={[s.btn, { margin: 16 }]} onPress={onAdd}>
        <Text style={s.btnText}>+ Add environment</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ---------- Add / edit form ----------
function EnvForm({ initial, onSave, onCancel }) {
  const [name, setName] = useState(initial?.name || '');
  const [url, setUrl] = useState(initial?.url || '');
  const [username, setUsername] = useState(initial?.username || '');
  const [password, setPassword] = useState(initial?.password || '');
  const [show, setShow] = useState(false);

  const save = () => {
    const nu = normalizeUrl(url);
    if (!name.trim() || !nu) { Alert.alert('Zaroori', 'Name aur Kibana URL dono likhein.'); return; }
    onSave({ name: name.trim(), url: nu, username: username.trim(), password });
  };

  return (
    <SafeAreaView style={s.screen}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, padding: 16 }}>
        <Text style={s.title}>{initial ? 'Edit environment' : 'Add environment'}</Text>
        <Text style={s.label}>Name</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Production" placeholderTextColor={C.dim} />
        <Text style={s.label}>Kibana URL</Text>
        <TextInput style={s.input} value={url} onChangeText={setUrl} placeholder="https://kibana.example.com" placeholderTextColor={C.dim}
          autoCapitalize="none" autoCorrect={false} keyboardType="url" />
        <Text style={s.label}>Username</Text>
        <TextInput style={s.input} value={username} onChangeText={setUsername} placeholder="elastic" placeholderTextColor={C.dim}
          autoCapitalize="none" autoCorrect={false} />
        <Text style={s.label}>Password</Text>
        <View style={s.row}>
          <TextInput style={[s.input, { flex: 1 }]} value={password} onChangeText={setPassword} secureTextEntry={!show}
            placeholder="••••••" placeholderTextColor={C.dim} autoCapitalize="none" autoCorrect={false} />
          <TouchableOpacity style={s.btnGhost} onPress={() => setShow(!show)}>
            <Text style={s.ghostText}>{show ? 'Hide' : 'Show'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={[s.sub, { textAlign: 'left', marginTop: 8 }]}>Password phone ke secure storage mein encrypted save hota hai.</Text>
        <View style={[s.row, { marginTop: 24 }]}>
          <TouchableOpacity style={[s.btn, { flex: 1 }]} onPress={save}><Text style={s.btnText}>Save</Text></TouchableOpacity>
          <TouchableOpacity style={s.btnGhost} onPress={onCancel}><Text style={s.ghostText}>Cancel</Text></TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ---------- Kibana browser ----------
function KibanaView({ env, cred, onExit }) {
  const web = useRef(null);
  const canBack = useRef(false);
  const [uri, setUri] = useState(env.url + '/app/home');
  const [tab, setTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [more, setMore] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem(DESKTOP_KEY).then((v) => setDesktop(v === '1')).catch(() => {});
  }, []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (more) { setMore(false); return true; }
      if (canBack.current && web.current) { web.current.goBack(); return true; }
      onExit(); return true;
    });
    return () => sub.remove();
  }, [more, onExit]);

  const go = (path, key) => {
    setError(null);
    setTab(key || null);
    setMore(false);
    const target = env.url + path;
    if (target === uri) web.current?.reload(); else setUri(target);
  };

  const toggleDesktop = async (v) => {
    setDesktop(v);
    try { await AsyncStorage.setItem(DESKTOP_KEY, v ? '1' : '0'); } catch {}
    setReloadKey((k) => k + 1);
  };

  const injected = autoLoginScript(cred);

  return (
    <SafeAreaView style={s.screen} edges={['top', 'left', 'right']}>
      <View style={s.topBar}>
        <TouchableOpacity onPress={onExit}><Text style={s.topBtn}>‹ Envs</Text></TouchableOpacity>
        <Text style={s.topTitle} numberOfLines={1}>{env.name}</Text>
        <TouchableOpacity onPress={() => { setError(null); web.current?.reload(); }}><Text style={s.topBtn}>⟳</Text></TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        {error ? (
          <View style={s.center}>
            <Text style={s.cardTitle}>Page load nahi hua</Text>
            <Text style={[s.sub, { marginVertical: 12 }]}>{error}</Text>
            <Text style={[s.sub, { marginBottom: 16 }]}>Internet / VPN check karein, aur ye ke URL sahi hai aur certificate valid hai.</Text>
            <TouchableOpacity style={s.btn} onPress={() => { setError(null); setReloadKey((k) => k + 1); }}>
              <Text style={s.btnText}>Dobara koshish</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <WebView
            key={`${reloadKey}-${desktop ? 'd' : 'm'}`}
            ref={web}
            source={{ uri }}
            originWhitelist={['*']}
            javaScriptEnabled
            domStorageEnabled
            sharedCookiesEnabled
            thirdPartyCookiesEnabled
            pullToRefreshEnabled
            allowsBackForwardNavigationGestures
            setSupportMultipleWindows={false}
            injectedJavaScriptBeforeContentLoaded={desktop ? desktopScript : undefined}
            injectedJavaScript={injected}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={(e) => {
              setLoading(false);
              // re-run auto login on every page (SPA redirects to /login on session expiry)
              web.current?.injectJavaScript(injected);
              if (desktop) web.current?.injectJavaScript(desktopScript);
            }}
            onNavigationStateChange={(n) => { canBack.current = n.canGoBack; }}
            onMessage={(e) => {
              if (e.nativeEvent.data === 'login_failed') {
                Alert.alert('Login fail', 'Saved username/password se login nahi hua. Environment edit karke credentials check karein.');
              }
            }}
            onError={(e) => setError(e.nativeEvent.description || 'Network error')}
            onHttpError={(e) => { if (e.nativeEvent.statusCode >= 500) setError(`Server error ${e.nativeEvent.statusCode}`); }}
            style={{ backgroundColor: C.bg }}
          />
        )}
        {loading && !error && (
          <View style={s.loader} pointerEvents="none"><ActivityIndicator color={C.accent} /></View>
        )}
      </View>

      <SafeAreaView edges={['bottom']} style={s.tabBar}>
        {TABS.map((t) => (
          <TouchableOpacity key={t.key} style={s.tab} onPress={() => go(t.path, t.key)}>
            <Text style={[s.tabText, tab === t.key && { color: C.accent }]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={s.tab} onPress={() => setMore(true)}>
          <Text style={[s.tabText, more && { color: C.accent }]}>More</Text>
        </TouchableOpacity>
      </SafeAreaView>

      <Modal visible={more} transparent animationType="slide" onRequestClose={() => setMore(false)}>
        <TouchableOpacity style={s.backdrop} activeOpacity={1} onPress={() => setMore(false)}>
          <View style={s.sheet}>
            {MORE.map((m) => (
              <TouchableOpacity key={m.label} style={s.sheetItem} onPress={() => go(m.path, null)}>
                <Text style={s.sheetText}>{m.label}</Text>
              </TouchableOpacity>
            ))}
            <View style={[s.sheetItem, s.row, { justifyContent: 'space-between' }]}>
              <Text style={s.sheetText}>Desktop layout</Text>
              <Switch value={desktop} onValueChange={toggleDesktop} trackColor={{ true: C.accent }} />
            </View>
            <TouchableOpacity style={s.sheetItem} onPress={() => { setMore(false); setReloadKey((k) => k + 1); }}>
              <Text style={s.sheetText}>Reload page</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.sheetItem} onPress={() => { setMore(false); onExit(); }}>
              <Text style={s.sheetText}>Environments</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

// ---------- App ----------
export default function App() {
  const [envs, setEnvs] = useState([]);
  const [ready, setReady] = useState(false);
  const [screen, setScreen] = useState({ name: 'list' });

  useEffect(() => { loadEnvs().then((l) => { setEnvs(l); setReady(true); }); }, []);

  const persist = async (list) => { setEnvs(list); await saveEnvs(list); };

  const handleSave = async (data) => {
    const editing = screen.env;
    const id = editing?.id || Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const entry = { id, name: data.name, url: data.url };
    const list = editing ? envs.map((e) => (e.id === id ? entry : e)) : [...envs, entry];
    await persist(list);
    try {
      await SecureStore.setItemAsync(credKey(id), JSON.stringify({ username: data.username, password: data.password }));
    } catch (e) { Alert.alert('Error', 'Password save nahi hua: ' + e.message); }
    setScreen({ name: 'list' });
  };

  const handleEdit = async (env) => {
    const cred = await loadCred(env.id);
    setScreen({ name: 'form', env: { ...env, ...cred } });
  };

  const handleRemove = (env) => {
    Alert.alert('Remove', `"${env.name}" hata dein?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: async () => {
        await persist(envs.filter((e) => e.id !== env.id));
        try { await SecureStore.deleteItemAsync(credKey(env.id)); } catch {}
      } },
    ]);
  };

  const handleConnect = async (env) => {
    const cred = await loadCred(env.id);
    setScreen({ name: 'kibana', env, cred });
  };

  const exit = useCallback(() => setScreen({ name: 'list' }), []);

  let body;
  if (!ready) body = <View style={[s.screen, s.center]}><ActivityIndicator color={C.accent} /></View>;
  else if (screen.name === 'form') body = <EnvForm initial={screen.env} onSave={handleSave} onCancel={exit} />;
  else if (screen.name === 'kibana') body = <KibanaView env={screen.env} cred={screen.cred} onExit={exit} />;
  else body = (
    <EnvList envs={envs} onAdd={() => setScreen({ name: 'form' })} onEdit={handleEdit}
      onRemove={handleRemove} onConnect={handleConnect} />
  );

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      {body}
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: C.text, fontSize: 24, fontWeight: '700', textAlign: 'center', marginTop: 16 },
  sub: { color: C.dim, fontSize: 14, textAlign: 'center', marginTop: 4 },
  card: { backgroundColor: C.card, borderColor: C.border, borderWidth: 1, borderRadius: 12, padding: 14 },
  cardTitle: { color: C.text, fontSize: 17, fontWeight: '600' },
  cardUrl: { color: C.dim, fontSize: 13, marginTop: 4, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btn: { backgroundColor: C.accent, borderRadius: 10, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
  btnText: { color: '#04110F', fontWeight: '700', fontSize: 15 },
  btnGhost: { paddingVertical: 12, paddingHorizontal: 12 },
  ghostText: { color: C.accent, fontWeight: '600' },
  label: { color: C.dim, marginTop: 14, marginBottom: 6 },
  input: { backgroundColor: C.card, color: C.text, borderColor: C.border, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 8, borderBottomColor: C.border, borderBottomWidth: 1 },
  topBtn: { color: C.accent, fontSize: 17, paddingHorizontal: 6 },
  topTitle: { color: C.text, fontWeight: '600', flex: 1, textAlign: 'center' },
  loader: { position: 'absolute', top: 12, alignSelf: 'center' },
  tabBar: { flexDirection: 'row', borderTopColor: C.border, borderTopWidth: 1, backgroundColor: C.card },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabText: { color: C.dim, fontSize: 12, fontWeight: '600' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: 32, paddingTop: 8 },
  sheetItem: { paddingVertical: 14, paddingHorizontal: 20, borderBottomColor: C.border, borderBottomWidth: StyleSheet.hairlineWidth },
  sheetText: { color: C.text, fontSize: 16 },
});

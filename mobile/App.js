import React, { useEffect, useMemo, useRef, useState, useCallback, createContext, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, ScrollView, StyleSheet, Alert, BackHandler,
  ActivityIndicator, Modal, Switch, KeyboardAvoidingView, Platform, StatusBar, AppState, Linking, useColorScheme,
} from 'react-native';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Localization from 'expo-localization';
import Constants from 'expo-constants';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { makeT, pickLang, LANGS, RTL_LANGS } from './i18n';

const PRIVACY_URL = 'https://github.com/hamzaraza2612/Kibana/blob/main/PRIVACY.md';
const DISCLAIMER = 'StackLens is an independent app and is not affiliated with, sponsored or endorsed by Elasticsearch B.V. Kibana and Elastic are trademarks of Elasticsearch B.V.';
const ENVS_KEY = 'sl_envs_v1';
const SETTINGS_KEY = 'sl_settings_v1';
const credKey = (id) => `cred_${id}`;
const LOCK_AFTER_MS = 30000;

const TAGS = ['#36B9A9', '#4C8DF6', '#E5534B', '#E0A030', '#A371F7', '#8B98A9'];
const THEMES = {
  dark: { bg: '#0B0F14', card: '#151B23', raised: '#1B2129', border: '#243041', text: '#E6EDF3', dim: '#8B98A9', accent: '#36B9A9', onAccent: '#04110F', danger: '#E5534B', bar: 'light-content' },
  light: { bg: '#F5F7FA', card: '#FFFFFF', raised: '#EEF1F5', border: '#D9DEE5', text: '#111820', dim: '#5C6773', accent: '#0F8C7E', onAccent: '#FFFFFF', danger: '#C93C37', bar: 'dark-content' },
};

const TABS = [
  { key: 'home', t: 'home', icon: '⌂', path: '/app/home' },
  { key: 'dash', t: 'dashboards', icon: '▦', path: '/app/dashboards' },
  { key: 'disc', t: 'discover', icon: '⌕', path: '/app/discover' },
  { key: 'vis', t: 'visualize', icon: '▥', path: '/app/visualize' },
];
const MORE = [
  { t: 'devtools', path: '/app/dev_tools#/console' },
  { t: 'alerts', path: '/app/management/insightsAndAlerting/triggersActions/rules' },
  { t: 'maps', path: '/app/maps' },
  { t: 'management', path: '/app/management' },
];

const Ctx = createContext(null);
const useApp = () => useContext(Ctx);

function normalizeUrl(u) {
  let s = (u || '').trim();
  if (!s) return '';
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  return s.replace(/\/+$/, '');
}
async function readJson(key, fallback) {
  try { const raw = await AsyncStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
async function loadCred(id) {
  try { const raw = await SecureStore.getItemAsync(credKey(id)); return raw ? JSON.parse(raw) : { username: '', password: '' }; }
  catch { return { username: '', password: '' }; }
}

function autoLoginScript(cred) {
  const u = JSON.stringify(cred.username || '');
  const p = JSON.stringify(cred.password || '');
  return `
(function(){
  var U=${u}, P=${p};
  if(!U||!P) return;
  function setVal(el,v){
    var d=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value');
    if(d&&d.set){d.set.call(el,v);}else{el.value=v;}
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function tries(){ try{return parseInt(sessionStorage.getItem('sl_tries')||'0',10);}catch(e){return 0;} }
  function bump(){ try{sessionStorage.setItem('sl_tries',String(tries()+1));}catch(e){} }
  var n=0;
  var t=setInterval(function(){
    n++; if(n>60){clearInterval(t);return;}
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
    } else if(location.pathname.indexOf('/login')<0 && document.querySelector('.euiHeader, [data-test-subj="kibanaChrome"]')){
      try{sessionStorage.removeItem('sl_tries');}catch(e){}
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

// ---------- small UI pieces ----------
function Btn({ title, onPress, kind = 'primary', style }) {
  const { c } = useApp();
  const primary = kind === 'primary';
  return (
    <TouchableOpacity onPress={onPress} accessibilityRole="button"
      style={[primary ? { backgroundColor: c.accent, borderRadius: 10, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' } : { paddingVertical: 12, paddingHorizontal: 12 }, style]}>
      <Text style={{ color: primary ? c.onAccent : kind === 'danger' ? c.danger : c.accent, fontWeight: '600', fontSize: 15 }}>{title}</Text>
    </TouchableOpacity>
  );
}
function Header({ title, left, right }) {
  const { c } = useApp();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border }}>
      <View style={{ minWidth: 70, alignItems: 'flex-start' }}>{left}</View>
      <Text style={{ flex: 1, textAlign: 'center', color: c.text, fontSize: 17, fontWeight: '600' }} numberOfLines={1}>{title}</Text>
      <View style={{ minWidth: 70, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}
function Field({ label, ...props }) {
  const { c } = useApp();
  return (
    <View style={{ marginTop: 14 }}>
      <Text style={{ color: c.dim, marginBottom: 6 }}>{label}</Text>
      <TextInput placeholderTextColor={c.dim} autoCapitalize="none" autoCorrect={false}
        style={{ backgroundColor: c.card, color: c.text, borderColor: c.border, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15 }}
        {...props} />
    </View>
  );
}

// ---------- screens ----------
function EnvList({ envs, onConnect, onAdd, onEdit, onRemove, onSettings }) {
  const { c, t } = useApp();
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const sorted = [...envs].sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0));
    const s = q.trim().toLowerCase();
    return s ? sorted.filter((e) => e.name.toLowerCase().includes(s) || e.url.toLowerCase().includes(s)) : sorted;
  }, [envs, q]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title="StackLens" right={<TouchableOpacity onPress={onSettings} accessibilityLabel={t('settings')}><Text style={{ color: c.accent, fontSize: 22 }}>⚙︎</Text></TouchableOpacity>} />
      {envs.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <View style={{ width: 84, height: 84, borderRadius: 24, backgroundColor: c.card, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
            <Text style={{ fontSize: 40, color: c.accent }}>▦</Text>
          </View>
          <Text style={{ color: c.text, fontSize: 20, fontWeight: '700', textAlign: 'center' }}>{t('emptyTitle')}</Text>
          <Text style={{ color: c.dim, fontSize: 15, textAlign: 'center', marginTop: 8, marginBottom: 24, lineHeight: 21 }}>{t('emptyBody')}</Text>
          <Btn title={'+ ' + t('addEnv')} onPress={onAdd} style={{ alignSelf: 'stretch' }} />
        </View>
      ) : (
        <>
          <Text style={{ color: c.dim, fontSize: 14, marginTop: 14, marginHorizontal: 16 }}>{t('chooseEnv')}</Text>
          {envs.length > 4 && (
            <TextInput value={q} onChangeText={setQ} placeholder="⌕" placeholderTextColor={c.dim}
              style={{ marginHorizontal: 16, marginTop: 10, backgroundColor: c.card, color: c.text, borderColor: c.border, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9 }} />
          )}
          <FlatList data={list} keyExtractor={(e) => e.id} contentContainerStyle={{ padding: 16, gap: 12 }}
            renderItem={({ item }) => (
              <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 14, padding: 14, borderLeftWidth: 4, borderLeftColor: item.color || TAGS[0] }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ color: c.text, fontSize: 17, fontWeight: '600', flex: 1 }} numberOfLines={1}>{item.name}</Text>
                  {item.lastUsed ? <Text style={{ color: c.dim, fontSize: 12 }}>{t('lastUsed')}: {new Date(item.lastUsed).toLocaleDateString()}</Text> : null}
                </View>
                <Text style={{ color: c.dim, fontSize: 13, marginTop: 4, marginBottom: 12 }} numberOfLines={1}>{item.url}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Btn title={t('connect')} onPress={() => onConnect(item)} style={{ flex: 1 }} />
                  <Btn title={t('edit')} kind="ghost" onPress={() => onEdit(item)} />
                  <Btn title={t('remove')} kind="danger" onPress={() => onRemove(item)} />
                </View>
              </View>
            )} />
          <Btn title={'+ ' + t('addEnv')} onPress={onAdd} style={{ margin: 16 }} />
        </>
      )}
    </SafeAreaView>
  );
}

function EnvForm({ initial, onSave, onCancel }) {
  const { c, t } = useApp();
  const [name, setName] = useState(initial?.name || '');
  const [url, setUrl] = useState(initial?.url || '');
  const [username, setUsername] = useState(initial?.username || '');
  const [password, setPassword] = useState(initial?.password || '');
  const [color, setColor] = useState(initial?.color || TAGS[0]);
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');

  const save = () => {
    const nu = normalizeUrl(url);
    if (!name.trim() || !nu) { setErr(t('required')); return; }
    onSave({ name: name.trim(), url: nu, username: username.trim(), password, color });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title={initial ? t('editEnv') : t('addEnv')} left={<Btn title={t('cancel')} kind="ghost" onPress={onCancel} />} right={<Btn title={t('save')} kind="ghost" onPress={save} />} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          <Field label={t('name')} value={name} onChangeText={(v) => { setName(v); setErr(''); }} placeholder="Production" autoCapitalize="words" />
          <Field label={t('url')} value={url} onChangeText={(v) => { setUrl(v); setErr(''); }} placeholder="https://kibana.example.com" keyboardType="url" />
          <Field label={t('username')} value={username} onChangeText={setUsername} placeholder="elastic" textContentType="username" />
          <View style={{ marginTop: 14 }}>
            <Text style={{ color: c.dim, marginBottom: 6 }}>{t('password')}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TextInput value={password} onChangeText={setPassword} secureTextEntry={!show} placeholder="••••••••" placeholderTextColor={c.dim}
                autoCapitalize="none" autoCorrect={false} textContentType="password"
                style={{ flex: 1, backgroundColor: c.card, color: c.text, borderColor: c.border, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15 }} />
              <Btn title={show ? t('hide') : t('show')} kind="ghost" onPress={() => setShow(!show)} />
            </View>
          </View>
          <Text style={{ color: c.dim, marginTop: 8, fontSize: 13 }}>🔒 {t('pwNote')}</Text>
          <Text style={{ color: c.dim, marginTop: 18, marginBottom: 8 }}>{t('color')}</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {TAGS.map((tag) => (
              <TouchableOpacity key={tag} onPress={() => setColor(tag)} accessibilityLabel={tag}
                style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: tag, borderWidth: color === tag ? 3 : 0, borderColor: c.text }} />
            ))}
          </View>
          {err ? <Text style={{ color: c.danger, marginTop: 14 }}>{err}</Text> : null}
          <Btn title={t('save')} onPress={save} style={{ marginTop: 24 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function SettingsScreen({ settings, setSettings, onBack }) {
  const { c, t } = useApp();
  const [langOpen, setLangOpen] = useState(false);
  const current = settings.lang ? (LANGS.find((l) => l[0] === settings.lang) || [])[1] : t('system');
  const toggleLock = async (v) => {
    if (v) {
      const has = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      if (!has || !enrolled) {
        const r = await LocalAuthentication.authenticateAsync({ promptMessage: 'StackLens' });
        if (!r.success) return;
      }
    }
    setSettings({ ...settings, lock: v });
  };
  const Row = ({ children, onPress }) => (
    <TouchableOpacity disabled={!onPress} onPress={onPress}
      style={{ backgroundColor: c.card, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border, flexDirection: 'row', alignItems: 'center' }}>
      {children}
    </TouchableOpacity>
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title={t('settings')} left={<Btn title="‹" kind="ghost" onPress={onBack} />} />
      <ScrollView>
        <View style={{ marginTop: 20, borderRadius: 12, overflow: 'hidden', marginHorizontal: 16 }}>
          <Row onPress={() => setLangOpen(true)}>
            <Text style={{ color: c.text, flex: 1, fontSize: 16 }}>{t('language')}</Text>
            <Text style={{ color: c.dim }}>{current} ›</Text>
          </Row>
          <Row>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={{ color: c.text, fontSize: 16 }}>{t('appLock')}</Text>
              <Text style={{ color: c.dim, fontSize: 13, marginTop: 2 }}>{t('appLockHint')}</Text>
            </View>
            <Switch value={!!settings.lock} onValueChange={toggleLock} trackColor={{ true: c.accent }} />
          </Row>
          <Row>
            <Text style={{ color: c.text, flex: 1, fontSize: 16 }}>{t('desktop')}</Text>
            <Switch value={!!settings.desktop} onValueChange={(v) => setSettings({ ...settings, desktop: v })} trackColor={{ true: c.accent }} />
          </Row>
        </View>
        <Text style={{ color: c.dim, marginTop: 24, marginHorizontal: 20, marginBottom: 6 }}>{t('about')}</Text>
        <View style={{ borderRadius: 12, overflow: 'hidden', marginHorizontal: 16 }}>
          <Row><Text style={{ color: c.text, flex: 1, fontSize: 16 }}>StackLens</Text><Text style={{ color: c.dim }}>v{Constants.expoConfig?.version || '1.0.0'}</Text></Row>
          <Row onPress={() => Linking.openURL(PRIVACY_URL)}><Text style={{ color: c.accent, flex: 1, fontSize: 16 }}>{t('privacy')}</Text><Text style={{ color: c.dim }}>↗</Text></Row>
        </View>
        <Text style={{ color: c.dim, fontSize: 12, margin: 20, lineHeight: 18 }}>{DISCLAIMER}</Text>
      </ScrollView>
      <Modal visible={langOpen} animationType="slide" onRequestClose={() => setLangOpen(false)}>
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
            <Header title={t('language')} left={<Btn title={t('cancel')} kind="ghost" onPress={() => setLangOpen(false)} />} />
            <FlatList data={[['', t('system')], ...LANGS]} keyExtractor={(l) => l[0] || 'sys'}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => { setSettings({ ...settings, lang: item[0] }); setLangOpen(false); }}
                  style={{ paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border, flexDirection: 'row' }}>
                  <Text style={{ color: c.text, fontSize: 16, flex: 1 }}>{item[1]}</Text>
                  {(settings.lang || '') === item[0] ? <Text style={{ color: c.accent, fontSize: 16 }}>✓</Text> : null}
                </TouchableOpacity>
              )} />
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </SafeAreaView>
  );
}

function KibanaView({ env, cred, envs, desktopDefault, onExit, onSwitch }) {
  const { c, t } = useApp();
  const web = useRef(null);
  const canBack = useRef(false);
  const [uri, setUri] = useState(env.url + '/app/home');
  const [tab, setTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [more, setMore] = useState(false);
  const [switcher, setSwitcher] = useState(false);
  const [desktop, setDesktop] = useState(!!desktopDefault);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (more || switcher) { setMore(false); setSwitcher(false); return true; }
      if (canBack.current && web.current) { web.current.goBack(); return true; }
      onExit(); return true;
    });
    return () => sub.remove();
  }, [more, switcher, onExit]);

  const go = (path, key) => {
    setError(null); setTab(key || null); setMore(false);
    const target = env.url + path;
    if (target === uri) web.current?.reload(); else setUri(target);
  };
  const injected = useMemo(() => autoLoginScript(cred), [cred]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }} edges={['top', 'left', 'right']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border }}>
        <Btn title={'‹ ' + t('envs')} kind="ghost" onPress={onExit} />
        <TouchableOpacity style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }} onPress={() => envs.length > 1 && setSwitcher(true)}>
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: env.color || TAGS[0], marginRight: 6 }} />
          <Text style={{ color: c.text, fontWeight: '600', fontSize: 16 }} numberOfLines={1}>{env.name}</Text>
          {envs.length > 1 ? <Text style={{ color: c.dim, marginLeft: 4 }}>▾</Text> : null}
        </TouchableOpacity>
        <Btn title="⟳" kind="ghost" onPress={() => { setError(null); web.current?.reload(); }} />
      </View>

      <View style={{ flex: 1 }}>
        {error ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 }}>
            <Text style={{ fontSize: 42, color: c.dim, marginBottom: 12 }}>⚠︎</Text>
            <Text style={{ color: c.text, fontSize: 18, fontWeight: '600', textAlign: 'center' }}>{t('loadFailed')}</Text>
            <Text style={{ color: c.dim, textAlign: 'center', marginVertical: 10 }}>{error}</Text>
            <Text style={{ color: c.dim, textAlign: 'center', marginBottom: 20 }}>{t('loadHint')}</Text>
            <Btn title={t('retry')} onPress={() => { setError(null); setReloadKey((k) => k + 1); }} />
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
            allowsInlineMediaPlayback
            setSupportMultipleWindows
            onOpenWindow={(e) => { const u = e.nativeEvent.targetUrl; if (u) Linking.openURL(u).catch(() => {}); }}
            injectedJavaScriptBeforeContentLoaded={desktop ? desktopScript : undefined}
            injectedJavaScript={injected}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => {
              setLoading(false);
              web.current?.injectJavaScript(injected);
              if (desktop) web.current?.injectJavaScript(desktopScript);
            }}
            onNavigationStateChange={(n) => { canBack.current = n.canGoBack; }}
            onMessage={(e) => { if (e.nativeEvent.data === 'login_failed') Alert.alert(t('loginFailed'), t('loginFailedBody')); }}
            onError={(e) => setError(e.nativeEvent.description || 'Network error')}
            onHttpError={(e) => { if (e.nativeEvent.statusCode >= 500) setError(`HTTP ${e.nativeEvent.statusCode}`); }}
            style={{ backgroundColor: c.bg }}
          />
        )}
        {loading && !error && <View style={{ position: 'absolute', top: 12, alignSelf: 'center' }} pointerEvents="none"><ActivityIndicator color={c.accent} /></View>}
      </View>

      <SafeAreaView edges={['bottom']} style={{ flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.border, backgroundColor: c.card }}>
        {TABS.map((tb) => {
          const on = tab === tb.key && !more;
          return (
            <TouchableOpacity key={tb.key} style={{ flex: 1, paddingVertical: 8, alignItems: 'center' }} onPress={() => go(tb.path, tb.key)} accessibilityRole="tab" accessibilityState={{ selected: on }}>
              <Text style={{ fontSize: 18, color: on ? c.accent : c.dim }}>{tb.icon}</Text>
              <Text style={{ fontSize: 11, fontWeight: '600', color: on ? c.accent : c.dim }} numberOfLines={1}>{t(tb.t)}</Text>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity style={{ flex: 1, paddingVertical: 8, alignItems: 'center' }} onPress={() => setMore(true)}>
          <Text style={{ fontSize: 18, color: more ? c.accent : c.dim }}>⋯</Text>
          <Text style={{ fontSize: 11, fontWeight: '600', color: more ? c.accent : c.dim }}>{t('more')}</Text>
        </TouchableOpacity>
      </SafeAreaView>

      <Modal visible={more || switcher} transparent animationType="slide" onRequestClose={() => { setMore(false); setSwitcher(false); }}>
        <TouchableOpacity style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }} activeOpacity={1} onPress={() => { setMore(false); setSwitcher(false); }}>
          <View style={{ backgroundColor: c.card, borderTopLeftRadius: 18, borderTopRightRadius: 18, paddingBottom: 34, paddingTop: 8 }}>
            <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: c.border, alignSelf: 'center', marginBottom: 6 }} />
            {switcher ? envs.map((e) => (
              <TouchableOpacity key={e.id} onPress={() => { setSwitcher(false); if (e.id !== env.id) onSwitch(e); }}
                style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 20, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border }}>
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: e.color || TAGS[0], marginRight: 10 }} />
                <Text style={{ color: c.text, fontSize: 16, flex: 1 }}>{e.name}</Text>
                {e.id === env.id ? <Text style={{ color: c.accent }}>✓</Text> : null}
              </TouchableOpacity>
            )) : (
              <>
                {MORE.map((m) => (
                  <TouchableOpacity key={m.t} onPress={() => go(m.path, null)} style={{ paddingVertical: 14, paddingHorizontal: 20, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border }}>
                    <Text style={{ color: c.text, fontSize: 16 }}>{t(m.t)}</Text>
                  </TouchableOpacity>
                ))}
                <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 20, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border }}>
                  <Text style={{ color: c.text, fontSize: 16, flex: 1 }}>{t('desktop')}</Text>
                  <Switch value={desktop} onValueChange={(v) => { setDesktop(v); setReloadKey((k) => k + 1); }} trackColor={{ true: c.accent }} />
                </View>
                <TouchableOpacity onPress={() => { setMore(false); setReloadKey((k) => k + 1); }} style={{ paddingVertical: 14, paddingHorizontal: 20, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border }}>
                  <Text style={{ color: c.text, fontSize: 16 }}>{t('reload')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { setMore(false); onExit(); }} style={{ paddingVertical: 14, paddingHorizontal: 20 }}>
                  <Text style={{ color: c.text, fontSize: 16 }}>{t('envs')}</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

function LockScreen({ onUnlock }) {
  const { c, t } = useApp();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      <Text style={{ fontSize: 48, color: c.accent, marginBottom: 12 }}>🔒</Text>
      <Text style={{ color: c.text, fontSize: 22, fontWeight: '700', marginBottom: 24 }}>StackLens</Text>
      <Btn title={t('unlock')} onPress={onUnlock} style={{ alignSelf: 'stretch' }} />
    </SafeAreaView>
  );
}

// ---------- App ----------
export default function App() {
  const scheme = useColorScheme();
  const c = THEMES[scheme === 'light' ? 'light' : 'dark'];
  const [envs, setEnvs] = useState([]);
  const [settings, setSettingsState] = useState({ lang: '', lock: false, desktop: false });
  const [ready, setReady] = useState(false);
  const [locked, setLocked] = useState(false);
  const [screen, setScreen] = useState({ name: 'list' });
  const bgAt = useRef(0);

  const deviceLang = Localization.getLocales?.()[0]?.languageCode || 'en';
  const lang = pickLang(settings.lang || deviceLang);
  const t = useMemo(() => makeT(lang), [lang]);
  const rtl = RTL_LANGS.includes(lang);

  useEffect(() => {
    (async () => {
      const [e, s] = await Promise.all([readJson(ENVS_KEY, []), readJson(SETTINGS_KEY, {})]);
      setEnvs(e);
      const merged = { lang: '', lock: false, desktop: false, ...s };
      setSettingsState(merged);
      if (merged.lock) setLocked(true);
      setReady(true);
    })();
  }, []);

  const unlock = useCallback(async () => {
    try {
      const r = await LocalAuthentication.authenticateAsync({ promptMessage: 'StackLens' });
      if (r.success) setLocked(false);
    } catch { setLocked(false); }
  }, []);

  useEffect(() => { if (locked && ready) unlock(); }, [locked, ready, unlock]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'background') bgAt.current = Date.now();
      if (s === 'active' && settings.lock && bgAt.current && Date.now() - bgAt.current > LOCK_AFTER_MS) setLocked(true);
    });
    return () => sub.remove();
  }, [settings.lock]);

  const setSettings = async (s) => { setSettingsState(s); try { await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch {} };
  const persist = async (list) => { setEnvs(list); try { await AsyncStorage.setItem(ENVS_KEY, JSON.stringify(list)); } catch {} };

  const handleSave = async (data) => {
    const editing = screen.env;
    const id = editing?.id || Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const entry = { id, name: data.name, url: data.url, color: data.color, lastUsed: editing?.lastUsed || 0 };
    await persist(editing ? envs.map((e) => (e.id === id ? entry : e)) : [...envs, entry]);
    try { await SecureStore.setItemAsync(credKey(id), JSON.stringify({ username: data.username, password: data.password })); }
    catch (e) { Alert.alert('Error', e.message); }
    setScreen({ name: 'list' });
  };
  const handleEdit = async (env) => setScreen({ name: 'form', env: { ...env, ...(await loadCred(env.id)) } });
  const handleRemove = (env) => {
    Alert.alert(t('remove'), `${t('removeQ')}\n\n${env.name}`, [
      { text: t('cancel'), style: 'cancel' },
      { text: t('remove'), style: 'destructive', onPress: async () => {
        await persist(envs.filter((e) => e.id !== env.id));
        try { await SecureStore.deleteItemAsync(credKey(env.id)); } catch {}
      } },
    ]);
  };
  const handleConnect = async (env) => {
    const cred = await loadCred(env.id);
    const updated = { ...env, lastUsed: Date.now() };
    persist(envs.map((e) => (e.id === env.id ? updated : e)));
    setScreen({ name: 'kibana', env: updated, cred, n: Date.now() });
  };
  const exit = useCallback(() => setScreen({ name: 'list' }), []);

  let body;
  if (!ready) body = <View style={{ flex: 1, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={c.accent} /></View>;
  else if (locked) body = <LockScreen onUnlock={unlock} />;
  else if (screen.name === 'form') body = <EnvForm initial={screen.env} onSave={handleSave} onCancel={exit} />;
  else if (screen.name === 'settings') body = <SettingsScreen settings={settings} setSettings={setSettings} onBack={exit} />;
  else if (screen.name === 'kibana') body = (
    <KibanaView key={screen.env.id + screen.n} env={screen.env} cred={screen.cred} envs={envs} desktopDefault={settings.desktop}
      onExit={exit} onSwitch={handleConnect} />
  );
  else body = (
    <EnvList envs={envs} onAdd={() => setScreen({ name: 'form' })} onEdit={handleEdit} onRemove={handleRemove}
      onConnect={handleConnect} onSettings={() => setScreen({ name: 'settings' })} />
  );

  return (
    <Ctx.Provider value={{ c, t, rtl }}>
      <SafeAreaProvider>
        <StatusBar barStyle={c.bar} backgroundColor={c.bg} />
        <View style={{ flex: 1, direction: rtl ? 'rtl' : 'ltr', backgroundColor: c.bg }}>{body}</View>
      </SafeAreaProvider>
    </Ctx.Provider>
  );
}

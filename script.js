'use strict';

// ═══════════════════════════════════════════
// I18N — SISTEMA DE IDIOMAS
// ═══════════════════════════════════════════
const I18N = {
  pt: {
    nav: { dashboard:'Início', habits:'Hábitos', tasks:'Tarefas', schedule:'Horários', settings:'Configurações' },
    dashboard: { title:'Visão Geral', subtitle:'Hoje', btnHabit:'+ Hábito', btnTask:'+ Tarefa' },
    stats: { habits:'Hábitos hoje', tasks:'Tarefas ativas', schedule:'Aulas na grade', urgent:'Urgentes', completed:'Concluídas semana', productivity:'Produtividade' },
    habits: { title:'Hábitos', dailyTitle:'Hábitos diários', progressToday:'Progresso de hoje', newHabit:'+ Novo hábito', weekLabel:'Esta semana', empty_title:'Nenhum hábito ainda', empty_sub:'Crie seu primeiro hábito para começar!' },
    tasks: { title:'Tarefas', all:'Todas', pending:'Pendente', doing:'Fazendo', done:'Concluídas', placeholder:'Adicionar tarefa rápida...', empty_title:'Nenhuma tarefa aqui', empty_sub:'Pressione Enter para adicionar!', newTask:'+ Nova tarefa' },
    schedule: { title:'Grade Semanal', btnAdd:'+ Aula', empty_title:'Nenhuma aula cadastrada', empty_sub:'Clique em um horário para adicionar', days:['SEG','TER','QUA','QUI','SEX'] },
    settings: { title:'Configurações', profileTitle:'Perfil', profileName:'Nome de exibição', profileSave:'Salvar', langTitle:'Idioma', themeTitle:'Aparência', themeLabel:'Modo escuro', dataTitle:'Dados', exportLabel:'Exportar dados', exportSub:'Baixar todos os dados em JSON', exportBtn:'⬇ Exportar', clearLabel:'Limpar todos os dados', clearSub:'Hábitos, tarefas e aulas serão apagados', clearBtn:'🗑 Limpar tudo', pwTitle:'Senha', curPw:'Senha atual', newPw:'Nova senha', confPw:'Confirmar senha', pwBtn:'Alterar senha', usersTitle:'Perfis' },
    pomodoro: { focus:'Foco', breakLabel:'Pausa', start:'Iniciar', pause:'Pausar', reset:'Resetar', sessions:'sessões hoje', focusDone:'Foco concluído! Descanse um pouco ☕', breakDone:'Pausa concluída! Hora de focar 🎯' },
    goals: { title:'Metas', tasks:'Tarefas concluídas', habits:'Hábitos mantidos', streak:'Sequência diária' },
    quickAdd: { task:'Tarefa', habit:'Hábito', schedule:'Horário', taskPh:'Nova tarefa...', habitPh:'Novo hábito...', schedulePh:'Nome da matéria...' },
    modal: { habit:'Novo hábito', task:'Nova tarefa', schedule:'Nova aula', habitName:'Nome do hábito', habitNamePh:'Ex: Estudar, Treino, Leitura...', icon:'Ícone', taskName:'Descrição', taskNamePh:'Descreva a tarefa...', category:'Categoria', date:'Data', status:'Status', priority:'Prioridade', normal:'Normal', urgent:'Urgente', notStarted:'Não iniciada', doing:'Fazendo', done:'Concluída', subject:'Nome da matéria', subjectPh:'Ex: Cálculo II, Física...', day:'Dia da semana', time:'Horário', color:'Cor', cancel:'Cancelar', save:'Salvar', days:['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira'], tags:{ mat:'Matéria', prazo:'Prazo', proj:'Projeto', estudo:'Estudo' } },
    toast: { created:'criado!', completed:'concluído!', removed:'removido', themeChanged:'Tema alterado', langChanged:'Idioma alterado', dataSaved:'Dados salvos', dataExported:'Dados exportados!', dataCleared:'Dados limpos', passwordChanged:'Senha alterada ✓', scheduleConflict:'Já existe uma aula nesse horário!', userRemoved:'Perfil removido' },
    login: { selectProfile:'Selecione seu perfil', enterPassword:'Digite sua senha', newProfile:'Novo perfil', clickToEnter:'Clique para entrar', passwordLabel:'Senha de', enter:'Entrar →', back:'← Voltar', newProfileName:'Nome do perfil', namePh:'Ex: João, Maria...', passwordPh:'Crie uma senha (mín. 4 caracteres)', createProfile:'Criar perfil →', addProfile:'+ Adicionar perfil' },
    weekdays: ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],
    months: ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],
  },
  en: {
    nav: { dashboard:'Home', habits:'Habits', tasks:'Tasks', schedule:'Schedule', settings:'Settings' },
    dashboard: { title:'Overview', subtitle:'Today', btnHabit:'+ Habit', btnTask:'+ Task' },
    stats: { habits:'Habits today', tasks:'Active tasks', schedule:'Classes', urgent:'Urgent', completed:'Done this week', productivity:'Productivity' },
    habits: { title:'Habits', dailyTitle:'Daily habits', progressToday:'Today\'s progress', newHabit:'+ New habit', weekLabel:'This week', empty_title:'No habits yet', empty_sub:'Create your first habit to get started!' },
    tasks: { title:'Tasks', all:'All', pending:'Pending', doing:'Doing', done:'Done', placeholder:'Quick add task...', empty_title:'Nothing here', empty_sub:'Press Enter to add!', newTask:'+ New task' },
    schedule: { title:'Weekly Schedule', btnAdd:'+ Class', empty_title:'No classes yet', empty_sub:'Click a slot to add a class', days:['MON','TUE','WED','THU','FRI'] },
    settings: { title:'Settings', profileTitle:'Profile', profileName:'Display name', profileSave:'Save', langTitle:'Language', themeTitle:'Appearance', themeLabel:'Dark mode', dataTitle:'Data', exportLabel:'Export data', exportSub:'Download all your data as JSON', exportBtn:'⬇ Export', clearLabel:'Clear all data', clearSub:'Habits, tasks and classes will be deleted', clearBtn:'🗑 Clear all', pwTitle:'Password', curPw:'Current password', newPw:'New password', confPw:'Confirm password', pwBtn:'Change password', usersTitle:'Profiles' },
    pomodoro: { focus:'Focus', breakLabel:'Break', start:'Start', pause:'Pause', reset:'Reset', sessions:'sessions today', focusDone:'Focus done! Take a break ☕', breakDone:'Break done! Time to focus 🎯' },
    goals: { title:'Goals', tasks:'Tasks completed', habits:'Habits maintained', streak:'Daily streak' },
    quickAdd: { task:'Task', habit:'Habit', schedule:'Class', taskPh:'New task...', habitPh:'New habit...', schedulePh:'Subject name...' },
    modal: { habit:'New habit', task:'New task', schedule:'New class', habitName:'Habit name', habitNamePh:'E.g.: Study, Workout, Reading...', icon:'Icon', taskName:'Description', taskNamePh:'Describe the task...', category:'Category', date:'Date', status:'Status', priority:'Priority', normal:'Normal', urgent:'Urgent', notStarted:'Not started', doing:'Doing', done:'Done', subject:'Subject name', subjectPh:'E.g.: Calculus, Physics...', day:'Day of week', time:'Time', color:'Color', cancel:'Cancel', save:'Save', days:['Monday','Tuesday','Wednesday','Thursday','Friday'], tags:{ mat:'Subject', prazo:'Deadline', proj:'Project', estudo:'Study' } },
    toast: { created:'created!', completed:'completed!', removed:'removed', themeChanged:'Theme changed', langChanged:'Language changed', dataSaved:'Data saved', dataExported:'Data exported!', dataCleared:'Data cleared', passwordChanged:'Password changed ✓', scheduleConflict:'A class already exists at that time!', userRemoved:'Profile removed' },
    login: { selectProfile:'Select your profile', enterPassword:'Enter your password', newProfile:'New profile', clickToEnter:'Click to enter', passwordLabel:'Password for', enter:'Enter →', back:'← Back', newProfileName:'Profile name', namePh:'E.g.: John, Mary...', passwordPh:'Create a password (min. 4 chars)', createProfile:'Create profile →', addProfile:'+ Add profile' },
    weekdays: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
    months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  },
  it: {
    nav: { dashboard:'Home', habits:'Abitudini', tasks:'Attività', schedule:'Orari', settings:'Impostazioni' },
    dashboard: { title:'Panoramica', subtitle:'Oggi', btnHabit:'+ Abitudine', btnTask:'+ Attività' },
    stats: { habits:'Abitudini oggi', tasks:'Attività attive', schedule:'Lezioni', urgent:'Urgenti', completed:'Completate settimana', productivity:'Produttività' },
    habits: { title:'Abitudini', dailyTitle:'Abitudini giornaliere', progressToday:'Progresso di oggi', newHabit:'+ Nuova abitudine', weekLabel:'Questa settimana', empty_title:'Nessuna abitudine', empty_sub:'Crea la tua prima abitudine!' },
    tasks: { title:'Attività', all:'Tutte', pending:'In sospeso', doing:'In corso', done:'Completate', placeholder:'Aggiungi attività veloce...', empty_title:'Nessuna attività', empty_sub:'Premi Invio per aggiungere!', newTask:'+ Nuova attività' },
    schedule: { title:'Orario settimanale', btnAdd:'+ Lezione', empty_title:'Nessuna lezione', empty_sub:'Clicca uno slot per aggiungere', days:['LUN','MAR','MER','GIO','VEN'] },
    settings: { title:'Impostazioni', profileTitle:'Profilo', profileName:'Nome visualizzato', profileSave:'Salva', langTitle:'Lingua', themeTitle:'Aspetto', themeLabel:'Modalità scura', dataTitle:'Dati', exportLabel:'Esporta dati', exportSub:'Scarica tutti i dati in JSON', exportBtn:'⬇ Esporta', clearLabel:'Cancella tutti i dati', clearSub:'Abitudini, attività e lezioni saranno cancellate', clearBtn:'🗑 Cancella tutto', pwTitle:'Password', curPw:'Password attuale', newPw:'Nuova password', confPw:'Conferma password', pwBtn:'Cambia password', usersTitle:'Profili' },
    pomodoro: { focus:'Focus', breakLabel:'Pausa', start:'Inizia', pause:'Pausa', reset:'Reimposta', sessions:'sessioni oggi', focusDone:'Focus completato! Fai una pausa ☕', breakDone:'Pausa finita! Ora concentrati 🎯' },
    goals: { title:'Obiettivi', tasks:'Attività completate', habits:'Abitudini mantenute', streak:'Sequenza giornaliera' },
    quickAdd: { task:'Attività', habit:'Abitudine', schedule:'Lezione', taskPh:'Nuova attività...', habitPh:'Nuova abitudine...', schedulePh:'Nome materia...' },
    modal: { habit:'Nuova abitudine', task:'Nuova attività', schedule:'Nuova lezione', habitName:'Nome abitudine', habitNamePh:'Es: Studiare, Allenarsi...', icon:'Icona', taskName:'Descrizione', taskNamePh:'Descrivi l\'attività...', category:'Categoria', date:'Data', status:'Stato', priority:'Priorità', normal:'Normale', urgent:'Urgente', notStarted:'Non iniziata', doing:'In corso', done:'Completata', subject:'Nome materia', subjectPh:'Es: Calcolo, Fisica...', day:'Giorno della settimana', time:'Orario', color:'Colore', cancel:'Annulla', save:'Salva', days:['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì'], tags:{ mat:'Materia', prazo:'Scadenza', proj:'Progetto', estudo:'Studio' } },
    toast: { created:'creato!', completed:'completato!', removed:'rimosso', themeChanged:'Tema cambiato', langChanged:'Lingua cambiata', dataSaved:'Dati salvati', dataExported:'Dati esportati!', dataCleared:'Dati cancellati', passwordChanged:'Password cambiata ✓', scheduleConflict:'Esiste già una lezione in quell\'orario!', userRemoved:'Profilo rimosso' },
    login: { selectProfile:'Seleziona il tuo profilo', enterPassword:'Inserisci la password', newProfile:'Nuovo profilo', clickToEnter:'Clicca per entrare', passwordLabel:'Password di', enter:'Entra →', back:'← Indietro', newProfileName:'Nome profilo', namePh:'Es: Mario, Lucia...', passwordPh:'Crea una password (min. 4 char)', createProfile:'Crea profilo →', addProfile:'+ Aggiungi profilo' },
    weekdays: ['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'],
    months: ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'],
  },
  zh: {
    nav: { dashboard:'首页', habits:'习惯', tasks:'任务', schedule:'课程表', settings:'设置' },
    dashboard: { title:'总览', subtitle:'今天', btnHabit:'+ 习惯', btnTask:'+ 任务' },
    stats: { habits:'今日习惯', tasks:'进行中任务', schedule:'课程数', urgent:'紧急', completed:'本周完成', productivity:'生产力' },
    habits: { title:'习惯', dailyTitle:'每日习惯', progressToday:'今日进度', newHabit:'+ 新习惯', weekLabel:'本周', empty_title:'还没有习惯', empty_sub:'创建您的第一个习惯！' },
    tasks: { title:'任务', all:'全部', pending:'待完成', doing:'进行中', done:'已完成', placeholder:'快速添加任务...', empty_title:'这里没有任务', empty_sub:'按回车键添加！', newTask:'+ 新任务' },
    schedule: { title:'每周课程表', btnAdd:'+ 课程', empty_title:'还没有课程', empty_sub:'点击时间槽添加课程', days:['周一','周二','周三','周四','周五'] },
    settings: { title:'设置', profileTitle:'个人资料', profileName:'显示名称', profileSave:'保存', langTitle:'语言', themeTitle:'外观', themeLabel:'深色模式', dataTitle:'数据', exportLabel:'导出数据', exportSub:'下载所有JSON格式数据', exportBtn:'⬇ 导出', clearLabel:'清除所有数据', clearSub:'习惯、任务和课程将被删除', clearBtn:'🗑 清除全部', pwTitle:'密码', curPw:'当前密码', newPw:'新密码', confPw:'确认密码', pwBtn:'更改密码', usersTitle:'用户' },
    pomodoro: { focus:'专注', breakLabel:'休息', start:'开始', pause:'暂停', reset:'重置', sessions:'今日专注', focusDone:'专注完成！休息一下 ☕', breakDone:'休息结束！继续专注 🎯' },
    goals: { title:'目标', tasks:'完成任务', habits:'保持习惯', streak:'每日连续' },
    quickAdd: { task:'任务', habit:'习惯', schedule:'课程', taskPh:'新任务...', habitPh:'新习惯...', schedulePh:'科目名称...' },
    modal: { habit:'新习惯', task:'新任务', schedule:'新课程', habitName:'习惯名称', habitNamePh:'例：学习、锻炼、阅读...', icon:'图标', taskName:'描述', taskNamePh:'描述任务...', category:'类别', date:'日期', status:'状态', priority:'优先级', normal:'普通', urgent:'紧急', notStarted:'未开始', doing:'进行中', done:'已完成', subject:'科目名称', subjectPh:'例：数学、物理...', day:'星期', time:'时间', color:'颜色', cancel:'取消', save:'保存', days:['星期一','星期二','星期三','星期四','星期五'], tags:{ mat:'科目', prazo:'截止', proj:'项目', estudo:'学习' } },
    toast: { created:'已创建！', completed:'已完成！', removed:'已删除', themeChanged:'主题已更改', langChanged:'语言已更改', dataSaved:'数据已保存', dataExported:'数据已导出！', dataCleared:'数据已清除', passwordChanged:'密码已更改 ✓', scheduleConflict:'该时间段已有课程！', userRemoved:'用户已删除' },
    login: { selectProfile:'选择您的账户', enterPassword:'输入密码', newProfile:'新账户', clickToEnter:'点击进入', passwordLabel:'密码', enter:'进入 →', back:'← 返回', newProfileName:'账户名称', namePh:'例：小明、小红...', passwordPh:'创建密码（至少4个字符）', createProfile:'创建账户 →', addProfile:'+ 添加账户' },
    weekdays: ['周日','周一','周二','周三','周四','周五','周六'],
    months: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
  }
};

let _lang = 'pt';
function t(path) {
  const keys = path.split('.');
  let obj = I18N[_lang];
  for (const k of keys) { obj = obj?.[k]; if (obj === undefined) break; }
  if (obj === undefined) { let fb = I18N['pt']; for (const k of keys) { fb = fb?.[k]; if (fb === undefined) break; } return fb ?? path; }
  return obj;
}

// ═══════════════════════════════════════════
// CONSTANTES
// ═══════════════════════════════════════════
const TIMES = ['07:00–08:40','08:50–10:30','10:40–12:20','13:30–15:10','15:20–17:00','17:10–18:50','19:00–20:40','20:50–22:30'];
const CUSTOM_SLOT = 99;
const AVATAR_COLORS = ['#0DD781','#00c9a7','#ff7f7f','#ffb84d','#b464ff','#64b4ff'];
const today = new Date();

const MOTIVATIONAL = [
  { e:'🌟', t:'Cada hábito marcado é uma vitória. Continue!' },
  { e:'🚀', t:'Você está construindo seu futuro hoje.' },
  { e:'🎯', t:'Foco total. Você consegue!' },
  { e:'💪', t:'Consistência é a chave para o sucesso.' },
  { e:'📚', t:'Aprender é o melhor investimento.' },
  { e:'🔥', t:'Mantenha a sequência! Cada dia conta.' },
  { e:'✨', t:'Pequenos passos constroem grandes conquistas.' },
  { e:'🧠', t:'Sua mente é seu maior recurso. Cuide dela!' },
  { e:'⚡', t:'Energia positiva. Dia produtivo à frente!' },
  { e:'🌱', t:'Crescimento acontece fora da zona de conforto.' },
];

const ACHIEVEMENTS_DEF = [
  { id:'first_task',   icon:'✅', name:'Primeira Tarefa', desc:'Complete sua primeira tarefa', check: (tasks, habits) => tasks.filter(x=>x.done).length >= 1 },
  { id:'five_tasks',   icon:'🏆', name:'Produtivo!',      desc:'Complete 5 tarefas',         check: (tasks, habits) => tasks.filter(x=>x.done).length >= 5 },
  { id:'ten_tasks',    icon:'🚀', name:'Imparável!',      desc:'Complete 10 tarefas',        check: (tasks, habits) => tasks.filter(x=>x.done).length >= 10 },
  { id:'first_habit',  icon:'🎯', name:'Primeiro Hábito', desc:'Marque seu primeiro hábito', check: (tasks, habits) => habits.filter(x=>x.done).length >= 1 },
  { id:'streak3',      icon:'🔥', name:'Em Chamas!',      desc:'Sequência de 3 dias',        check: (tasks, habits) => habits.some(h=>(h.streak||0)>=3) },
  { id:'streak7',      icon:'⚡', name:'Semana Perfeita', desc:'Sequência de 7 dias',        check: (tasks, habits) => habits.some(h=>(h.streak||0)>=7) },
  { id:'all_habits',   icon:'🌟', name:'Dia Perfeito',    desc:'Complete todos os hábitos',  check: (tasks, habits) => habits.length > 0 && habits.every(h=>h.done) },
];

// ═══════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════
let _isDark = true;

function initTheme() {
  const saved = localStorage.getItem('f2026_theme');
  _isDark = saved ? saved === 'dark' : true;
  applyTheme();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', _isDark ? 'dark' : 'light');
  const icon = document.getElementById('themeBtnIcon');
  if (icon) { icon.setAttribute('data-lucide', _isDark ? 'sun' : 'moon'); lucide.createIcons(); }
}

function toggleTheme() {
  _isDark = !_isDark;
  localStorage.setItem('f2026_theme', _isDark ? 'dark' : 'light');
  applyTheme();
  toast(t('toast.themeChanged'), 'info', 2000);
}

// ═══════════════════════════════════════════
// ACCENT COLOR
// ═══════════════════════════════════════════
function initAccentColor() {
  const saved = localStorage.getItem('f2026_accent');
  if (saved) applyAccentColor(saved, false);
}

function hexToRgb(hex) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1],16)},${parseInt(r[2],16)},${parseInt(r[3],16)}` : '13,215,129';
}

function applyAccentColor(color, save = true) {
  const root = document.documentElement;
  root.style.setProperty('--accent', color);
  root.style.setProperty('--accent-rgb', hexToRgb(color));
  root.style.setProperty('--accent-h', color);
  if (save) localStorage.setItem('f2026_accent', color);
  document.querySelectorAll('.accent-swatch').forEach(s => s.classList.toggle('active', s.dataset.color === color));
}

function setAccentColor(el) {
  applyAccentColor(el.dataset.color);
  toast('Cor alterada!', 'success', 1500);
}

// ═══════════════════════════════════════════
// DENSITY
// ═══════════════════════════════════════════
function initDensity() {
  const saved = localStorage.getItem('f2026_density') || 'comfortable';
  applyDensity(saved, false);
}

function applyDensity(mode, save = true) {
  document.body.classList.toggle('density-compact', mode === 'compact');
  if (save) localStorage.setItem('f2026_density', mode);
  document.getElementById('densityCompact')?.classList.toggle('btn-primary', mode === 'compact');
  document.getElementById('densityComfy')?.classList.toggle('btn-primary', mode === 'comfortable');
  document.getElementById('densityCompact')?.classList.toggle('btn-ghost', mode !== 'compact');
  document.getElementById('densityComfy')?.classList.toggle('btn-ghost', mode !== 'comfortable');
}

function setDensity(mode) {
  applyDensity(mode);
  toast(mode === 'compact' ? 'Modo compacto ativado' : 'Modo confortável ativado', 'info', 1500);
}

// ═══════════════════════════════════════════
// LANGUAGE
// ═══════════════════════════════════════════
function initLang() {
  const saved = localStorage.getItem('f2026_lang');
  _lang = saved || 'pt';
}

function setLang(code) {
  if (!I18N[code]) return;
  _lang = code;
  localStorage.setItem('f2026_lang', code);
  closeLangMenu();
  renderNav();
  renderAll();
  toast(t('toast.langChanged'), 'info', 2000);
}

function renderNav() {
  const views = ['dashboard','habits','tasks','schedule','settings'];
  document.querySelectorAll('.topnav-item').forEach((el, i) => {
    const v = views[i]; const icon = el.querySelector('i');
    el.innerHTML = ''; if (icon) el.appendChild(icon);
    el.appendChild(document.createTextNode(' ' + t(`nav.${v}`)));
  });
  document.querySelectorAll('.mobile-nav-item').forEach((el, i) => {
    const v = views[i]; const icon = el.querySelector('i');
    el.innerHTML = ''; if (icon) el.appendChild(icon);
    el.appendChild(document.createTextNode(' ' + t(`nav.${v}`)));
  });
  const langBtn = document.getElementById('langBtnLabel');
  if (langBtn) langBtn.textContent = _lang.toUpperCase();
  document.querySelectorAll('.lang-opt').forEach(opt => opt.classList.toggle('active', opt.dataset.lang === _lang));
}

function toggleLangMenu() { document.getElementById('langDropdown').classList.toggle('open'); }
function closeLangMenu()  { document.getElementById('langDropdown')?.classList.remove('open'); }

// ═══════════════════════════════════════════
// STORAGE
// ═══════════════════════════════════════════
const GLOBAL_PREFIX = 'f2026_';
function gGet(key, def = null) { try { const r = localStorage.getItem(GLOBAL_PREFIX + key); return r !== null ? JSON.parse(r) : def; } catch { return def; } }
function gSet(key, val) { try { localStorage.setItem(GLOBAL_PREFIX + key, JSON.stringify(val)); } catch {} }
function sGet(key) { try { return sessionStorage.getItem(GLOBAL_PREFIX + key); } catch { return null; } }
function sSet(key, val) { try { sessionStorage.setItem(GLOBAL_PREFIX + key, val); } catch {} }
function sRemove(key) { try { sessionStorage.removeItem(GLOBAL_PREFIX + key); } catch {} }

let _currentUser = null;
function uKey(key) { return `${GLOBAL_PREFIX}u_${_currentUser}_${key}`; }
function uGet(key, def = null) { try { const r = localStorage.getItem(uKey(key)); return r !== null ? JSON.parse(r) : def; } catch { return def; } }
function uSet(key, val) { try { localStorage.setItem(uKey(key), JSON.stringify(val)); } catch {} }
function wipeUser(username) {
  const prefix = `${GLOBAL_PREFIX}u_${username}_`;
  try { Object.keys(localStorage).filter(k => k.startsWith(prefix)).forEach(k => localStorage.removeItem(k)); } catch {}
}

// ═══════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════
async function hashPassword(password) {
  try {
    const enc = new TextEncoder();
    const buf = await crypto.subtle.digest('SHA-256', enc.encode(password));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
  } catch {
    let h = 0;
    for (let i = 0; i < password.length; i++) h = (Math.imul(31, h) + password.charCodeAt(i)) | 0;
    return 'fb_' + Math.abs(h).toString(16);
  }
}

function getUsers()    { return gGet('users', {}); }
function saveUsers(u)  { gSet('users', u); }

function ensureDefaultUser() {
  const users = getUsers();
  if (Object.keys(users).length === 0) {
    hashPassword('faculdade2026').then(hash => {
      const u = getUsers();
      if (!u['estudante']) {
        u['estudante'] = { displayName: 'estudante', passwordHash: hash, createdAt: new Date().toISOString(), avatarColor: AVATAR_COLORS[0] };
        saveUsers(u);
      }
      renderLoginScreen();
    });
    return false;
  }
  return true;
}

async function createUser(username, password) {
  const key = username.trim().toLowerCase();
  if (!key || key.length < 2) return { ok: false, error: 'Nome deve ter ao menos 2 caracteres.' };
  if (!/^[a-zA-ZÀ-ú0-9 _-]{2,30}$/.test(username.trim())) return { ok: false, error: 'Nome inválido.' };
  if (!password || password.length < 4) return { ok: false, error: 'Senha deve ter ao menos 4 caracteres.' };
  const users = getUsers();
  if (users[key]) return { ok: false, error: 'Já existe um perfil com esse nome.' };
  const color = AVATAR_COLORS[Object.keys(users).length % AVATAR_COLORS.length];
  users[key] = { displayName: username.trim(), passwordHash: await hashPassword(password), createdAt: new Date().toISOString(), avatarColor: color };
  saveUsers(users);
  return { ok: true, username: key };
}

async function validateLogin(username, password) {
  const users = getUsers(); const key = username.trim().toLowerCase();
  if (!users[key]) return { ok: false, error: 'Usuário não encontrado.' };
  const hash = await hashPassword(password);
  if (hash !== users[key].passwordHash) return { ok: false, error: 'Senha incorreta.' };
  return { ok: true, username: key };
}

// ═══════════════════════════════════════════
// APP STATE
// ═══════════════════════════════════════════
let habits = [], tasks = [], events = [], weekChecks = {};
let weekOffset = 0;
let hid = 1, tid = 1, eid = 1;
let taskFilter = 'todas', taskFilterPage = 'todas';
let taskSearch = '', taskSearchPage = '';
let selEmoji = 'sun';
let selEvColor = { c: 'rgba(13,215,129,0.18)', b: '#0DD781' };
let unlockedAchievements = new Set();

// Pomodoro settings
let pomoFocusMins = 25, pomoBreakMins = 5, pomoSoundOn = true;

// Undo system
let _undoStack = [];
let _dragSrcId = null; // task drag-and-drop
let _undoTimer = null;

function daysAhead(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().split('T')[0]; }
function todayStr() { return today.toISOString().split('T')[0]; }
function fmtDate(s) { if (!s) return ''; const d = new Date(s + 'T00:00:00'); return `${d.getDate()} ${t('months')[d.getMonth()]}.`; }
function isOverdue(dateStr) { if (!dateStr) return false; return dateStr < todayStr(); }

function defaultHabits() {
  return [
    { id:1, e:'sun',            label:'Acordar cedo',    done:false, streak:0 },
    { id:2, e:'clipboard-list', label:'Tarefas diárias', done:false, streak:0 },
    { id:3, e:'heart',          label:'Estudar',         done:false, streak:0 },
    { id:4, e:'globe',          label:'Inglês',          done:false, streak:0 },
    { id:5, e:'gamepad-2',      label:'Hobby',           done:false, streak:0 },
    { id:6, e:'book-open',      label:'Leitura',         done:false, streak:0 },
    { id:7, e:'dumbbell',       label:'Treino',          done:false, streak:0 },
    { id:8, e:'moon',           label:'Dormir cedo',     done:false, streak:0 },
  ];
}

function defaultTasks() {
  return [
    { id:1, name:'Revisão de Cálculo — Cap. 3',  tag:'mat',    date:daysAhead(0),  status:'pendente', priority:'urgent', done:false },
    { id:2, name:'Entregar relatório de Lab',     tag:'prazo',  date:daysAhead(2),  status:'fazendo',  priority:'',       done:false },
    { id:3, name:'Projeto final de Programação',  tag:'proj',   date:daysAhead(7),  status:'pendente', priority:'',       done:false },
    { id:4, name:'Resumo de Física — Ondas',      tag:'estudo', date:daysAhead(1),  status:'pendente', priority:'',       done:false },
    { id:5, name:'Lista de exercícios — Álgebra', tag:'mat',    date:daysAhead(-1), status:'done',     priority:'',       done:true  },
  ];
}

function loadUserData() {
  habits     = uGet('habits',     defaultHabits());
  tasks      = uGet('tasks',      defaultTasks());
  events     = uGet('events',     []);
  weekChecks = uGet('weekChecks', {});
  hid = uGet('hid', Math.max(...habits.map(h => h.id), 0) + 1);
  tid = uGet('tid', Math.max(...tasks.map(t => t.id),  0) + 1);
  eid = uGet('eid', Math.max(...events.map(e => e.id), 0) + 1);
  unlockedAchievements = new Set(uGet('achievements', []));

  // Pomodoro settings
  pomoFocusMins = uGet('pomoFocusMins', 25);
  pomoBreakMins = uGet('pomoBreakMins', 5);
  pomoSoundOn   = uGet('pomoSoundOn', true);
  POMO_MODES.focus = pomoFocusMins * 60;
  POMO_MODES.break = pomoBreakMins * 60;
  pomoTime = POMO_MODES[pomoMode];
  loadPomoSessionsData();

  habits.forEach(h => {
    if (h.streak === undefined) h.streak = 0;
    const emojiMap = { '☀️':'sun','🌙':'moon','📋':'clipboard-list','💕':'heart','🌎':'globe','🎮':'gamepad-2','📚':'book-open','💪':'dumbbell','⭐':'star','📖':'book-open','🎯':'target','✍️':'pencil','🏃':'activity','🍎':'coffee' };
    if (emojiMap[h.e]) h.e = emojiMap[h.e];
  });
}

function persist() {
  uSet('habits', habits); uSet('tasks', tasks); uSet('events', events);
  uSet('weekChecks', weekChecks); uSet('hid', hid); uSet('tid', tid); uSet('eid', eid);
  uSet('achievements', [...unlockedAchievements]);
}

// ═══════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════
function toast(msg, type = 'success', duration = 3000) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  const iconMap = { success:'check', error:'x', info:'info', warning:'alert-triangle' };
  el.innerHTML = `
    <div class="toast-icon-wrap"><i data-lucide="${iconMap[type]||'info'}"></i></div>
    <span class="toast-msg">${msg}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
  container.appendChild(el);
  lucide.createIcons({ nodes: [el] });
  requestAnimationFrame(() => el.classList.add('toast-visible'));
  if (duration > 0) setTimeout(() => {
    el.classList.remove('toast-visible'); el.classList.add('toast-hiding');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  }, duration);
}

// ═══════════════════════════════════════════
// CONFIRM DIALOG
// ═══════════════════════════════════════════
function confirmDialog(title, sub, icon, onConfirm) {
  const overlay = document.getElementById('confirmOverlay');
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmSub').textContent = sub;
  document.getElementById('confirmIcon').textContent = icon || '⚠️';
  overlay.classList.remove('hidden');

  const okBtn = document.getElementById('confirmOk');
  const cancelBtn = document.getElementById('confirmCancel');

  const close = () => overlay.classList.add('hidden');
  const newOk = okBtn.cloneNode(true);
  const newCancel = cancelBtn.cloneNode(true);
  okBtn.replaceWith(newOk);
  cancelBtn.replaceWith(newCancel);

  newOk.addEventListener('click', () => { close(); onConfirm(); });
  newCancel.addEventListener('click', close);
}

// ═══════════════════════════════════════════
// UNDO SYSTEM
// ═══════════════════════════════════════════
function pushUndo(msg, restoreFn) {
  _undoStack.push(restoreFn);
  const bar = document.getElementById('undoBar');
  document.getElementById('undoMsg').textContent = msg;
  bar.classList.remove('hidden');
  if (_undoTimer) clearTimeout(_undoTimer);
  _undoTimer = setTimeout(() => { bar.classList.add('hidden'); _undoStack.pop(); }, 5000);
  lucide.createIcons({ nodes: [bar] });
}

function doUndo() {
  const fn = _undoStack.pop();
  if (fn) { fn(); renderAll(); toast('Ação desfeita!', 'info', 2000); }
  document.getElementById('undoBar').classList.add('hidden');
  if (_undoTimer) clearTimeout(_undoTimer);
}

// ═══════════════════════════════════════════
// PARTICLE BURST
// ═══════════════════════════════════════════
function burst(x, y, color = 'var(--accent)') {
  const container = document.getElementById('particleContainer');
  for (let i = 0; i < 8; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = x + 'px'; p.style.top = y + 'px';
    p.style.background = color;
    const angle = (i / 8) * Math.PI * 2;
    const dist = 30 + Math.random() * 40;
    p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    container.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
}

// ═══════════════════════════════════════════
// MOTIVATIONAL BANNER
// ═══════════════════════════════════════════
function renderMotivation() {
  const el = document.getElementById('motivationBanner');
  if (!el) return;
  const done = habits.filter(h => h.done).length;
  const total = habits.length;
  let msg;
  if (total === 0) msg = MOTIVATIONAL[0];
  else if (done === total && total > 0) msg = { e:'🏆', t:'Todos os hábitos completos! Dia incrível!' };
  else if (done > total / 2) msg = { e:'🔥', t:`${done} de ${total} hábitos feitos. Quase lá!` };
  else msg = MOTIVATIONAL[Math.floor(Date.now() / 86400000) % MOTIVATIONAL.length];
  document.getElementById('motivEmoji').textContent = msg.e;
  document.getElementById('motivText').textContent = msg.t;
}

// ═══════════════════════════════════════════
// ACHIEVEMENTS
// ═══════════════════════════════════════════
function checkAchievements() {
  let newUnlocks = [];
  ACHIEVEMENTS_DEF.forEach(a => {
    if (!unlockedAchievements.has(a.id) && a.check(tasks, habits)) {
      unlockedAchievements.add(a.id);
      newUnlocks.push(a);
    }
  });
  if (newUnlocks.length) {
    persist();
    newUnlocks.forEach(a => {
      setTimeout(() => toast(`${a.icon} Conquista desbloqueada: ${a.name}!`, 'success', 5000), 600);
    });
    renderAchievements();
  }
}

function renderAchievements() {
  const el = document.getElementById('achievementsList');
  if (!el) return;
  const items = ACHIEVEMENTS_DEF.map(a => {
    const unlocked = unlockedAchievements.has(a.id);
    return `<div class="achievement-item ${unlocked ? '' : 'locked'}">
      <div class="achievement-icon">${a.icon}</div>
      <div class="achievement-info">
        <div class="achievement-name">${a.name}</div>
        <div class="achievement-desc">${a.desc}</div>
      </div>
      ${unlocked ? '<span class="achievement-badge">✓</span>' : ''}
    </div>`;
  });
  el.innerHTML = items.join('');
}

// ═══════════════════════════════════════════
// ONBOARDING
// ═══════════════════════════════════════════
let _obStep = 0;

function startOnboarding() {
  _obStep = 0;
  const overlay = document.getElementById('onboardingOverlay');
  overlay.classList.remove('hidden');
  showObStep(0);
}

function showObStep(n) {
  document.querySelectorAll('.onboarding-step').forEach((s, i) => {
    if (i === n) {
      s.classList.remove('hidden');
      s.classList.add('ob-slide-in');
      setTimeout(() => s.classList.remove('ob-slide-in'), 350);
    } else {
      s.classList.add('hidden');
    }
  });
}

function nextOnboarding() {
  _obStep++;
  if (_obStep >= 4) { finishOnboarding(); return; }
  showObStep(_obStep);
}

function skipOnboarding() {
  document.getElementById('onboardingOverlay').classList.add('hidden');
  localStorage.setItem('f2026_onboarded', '1');
}

function finishOnboarding() {
  document.getElementById('onboardingOverlay').classList.add('hidden');
  localStorage.setItem('f2026_onboarded', '1');
  toast('Bem-vindo ao Atlas Academy! 🎓', 'success', 4000);
}

// ═══════════════════════════════════════════
// SOUND (Pomodoro)
// ═══════════════════════════════════════════
function playBeep() {
  if (!pomoSoundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = 800; osc.type = 'sine';
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.8);
  } catch {}
}

function notifyPomo(msg) {
  playBeep();
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Atlas Academy', { body: msg, icon: '' });
  }
}

function requestNotifPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

// ═══════════════════════════════════════════
// LOGIN
// ═══════════════════════════════════════════
let selectedLoginUser = null;
let loginStep = 'select';

function renderLoginScreen() {
  const users = getUsers();
  const userList = Object.keys(users);
  const screen = document.getElementById('loginScreen');
  const L = I18N[_lang]?.login || I18N.pt.login;

  screen.innerHTML = `
    <div class="login-bg-pattern"></div>
    <div class="login-box">
      <div class="login-logo">
        <div class="login-logo-icon">𝒮</div>
        <div>
          <div class="login-logo-text">Atlas Academy</div>
          <div class="login-logo-sub" id="loginSubtitle">${L.selectProfile}</div>
        </div>
      </div>

      <div id="loginStepSelect" class="${loginStep !== 'select' ? 'hidden' : ''}">
        <div class="user-select-area">
          ${userList.map(u => `
            <div class="user-option" onclick="selectLoginUser('${u}')">
              <div class="user-avatar" style="background:${users[u].avatarColor||'var(--accent)'}">
                ${(users[u].displayName||u)[0].toUpperCase()}
              </div>
              <div>
                <div class="user-name-lbl">${users[u].displayName || u}</div>
                <div class="user-sub-lbl">${L.clickToEnter}</div>
              </div>
            </div>
          `).join('')}
        </div>
        <button class="new-user-btn" onclick="showNewUserStep()" style="margin-top:10px">${L.addProfile}</button>
      </div>

      <div id="loginStepPassword" class="${loginStep !== 'password' ? 'hidden' : ''}">
        <div class="login-label">${L.passwordLabel} <strong id="loginUserNameLbl" style="color:var(--text)"></strong></div>
        <input class="login-input" id="pwInput" type="password" placeholder="••••••••"
               onkeydown="if(event.key==='Enter') tryLogin()">
        <div class="login-error" id="loginError"></div>
        <button class="login-btn" onclick="tryLogin()">${L.enter}</button>
        <div class="login-hint" onclick="backToSelect()" style="margin-top:8px">${L.back}</div>
      </div>

      <div id="loginStepNewUser" class="${loginStep !== 'newuser' ? 'hidden' : ''}">
        <div>
          <div class="login-label">${L.newProfileName}</div>
          <input class="login-input" id="newUsername" type="text" placeholder="${L.namePh}"
                 onkeydown="if(event.key==='Enter') document.getElementById('newPassword').focus()"
                 style="margin-bottom:14px">
        </div>
        <div>
          <div class="login-label">Senha</div>
          <input class="login-input" id="newPassword" type="password" placeholder="${L.passwordPh}"
                 onkeydown="if(event.key==='Enter') doCreateNewUser()">
        </div>
        <div class="login-error" id="newUserError"></div>
        <button class="login-btn" onclick="doCreateNewUser()" style="margin-top:8px">${L.createProfile}</button>
        <div class="login-hint" onclick="backToSelect()" style="margin-top:8px">${L.back}</div>
      </div>
    </div>`;

  if (loginStep === 'password') {
    document.getElementById('loginUserNameLbl').textContent = getUsers()[selectedLoginUser]?.displayName || selectedLoginUser;
    setTimeout(() => document.getElementById('pwInput')?.focus(), 100);
  }
  if (loginStep === 'newuser') setTimeout(() => document.getElementById('newUsername')?.focus(), 100);
}

function selectLoginUser(username) {
  selectedLoginUser = username;
  loginStep = 'password';
  document.getElementById('loginStepSelect').classList.add('hidden');
  document.getElementById('loginStepPassword').classList.remove('hidden');
  document.getElementById('loginSubtitle').textContent = I18N[_lang]?.login?.enterPassword || 'Digite sua senha';
  document.getElementById('loginUserNameLbl').textContent = getUsers()[username]?.displayName || username;
  setTimeout(() => document.getElementById('pwInput')?.focus(), 100);
}

function showNewUserStep() {
  loginStep = 'newuser';
  document.getElementById('loginStepSelect').classList.add('hidden');
  document.getElementById('loginStepNewUser').classList.remove('hidden');
  document.getElementById('loginSubtitle').textContent = I18N[_lang]?.login?.newProfile || 'Novo perfil';
  setTimeout(() => document.getElementById('newUsername')?.focus(), 100);
}

function backToSelect() { loginStep = 'select'; selectedLoginUser = null; renderLoginScreen(); }

async function tryLogin() {
  const pw = document.getElementById('pwInput').value;
  const result = await validateLogin(selectedLoginUser, pw);
  if (result.ok) { sSet('session', result.username); doLogin(result.username); }
  else {
    const inp = document.getElementById('pwInput');
    inp.classList.add('error');
    document.getElementById('loginError').textContent = result.error;
    setTimeout(() => inp.classList.remove('error'), 500);
    inp.value = '';
  }
}

async function doCreateNewUser() {
  const username = document.getElementById('newUsername').value;
  const password = document.getElementById('newPassword').value;
  const errEl = document.getElementById('newUserError');
  errEl.textContent = '';
  const result = await createUser(username, password);
  if (!result.ok) { errEl.textContent = result.error; return; }
  sSet('session', result.username);
  doLogin(result.username);
}

function doLogin(username) {
  _currentUser = username;
  loadUserData();
  const screen = document.getElementById('loginScreen');
  screen.style.opacity = '0'; screen.style.transition = 'opacity 0.3s';
  setTimeout(() => { screen.style.display = 'none'; showApp(); }, 300);
}

function logout() { sRemove('session'); loginStep = 'select'; selectedLoginUser = null; _currentUser = null; location.reload(); }

function showApp() {
  const app = document.getElementById('app');
  app.classList.add('visible');
  const users = getUsers(); const meta = users[_currentUser] || {};
  const avatarEl = document.getElementById('headerAvatar');
  if (avatarEl) {
    avatarEl.childNodes[0].textContent = (meta.displayName || _currentUser)[0].toUpperCase();
    avatarEl.style.background = `linear-gradient(135deg, ${meta.avatarColor || 'var(--accent)'}, var(--accent-h))`;
  }
  const menuName = document.getElementById('avatarMenuName');
  if (menuName) menuName.textContent = meta.displayName || _currentUser;
  initApp();
}

// ═══════════════════════════════════════════
// APP INIT
// ═══════════════════════════════════════════
function initApp() {
  const DAYS_LONG = t('weekdays');
  const MONTHS    = t('months');
  const dateStr = `${DAYS_LONG[today.getDay()]}, ${today.getDate()} de ${MONTHS[today.getMonth()]} ${today.getFullYear()}`;
  const dashDate = document.getElementById('dashDateLabel');
  if (dashDate) dashDate.textContent = dateStr;

  const habitDL = document.getElementById('habitDateLbl');
  if (habitDL) habitDL.textContent = `${today.getDate()} ${t('months')[today.getMonth()].toUpperCase()}.`;

  const habitDL2 = document.getElementById('habitDateLbl2');
  if (habitDL2) habitDL2.textContent = `${today.getDate()} ${t('months')[today.getMonth()].toUpperCase()}.`;

  // Init settings UI
  initAccentColor();
  initDensity();
  loadPomoSettings();

  renderAll();

  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
      closeMobileMenu(); closeAvatarMenu(); closeLangMenu();
      document.getElementById('shortcutsPanel')?.classList.remove('open');
    }
    const tag = document.activeElement?.tagName;
    const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.contentEditable === 'true';
    if (!isEditing) {
      if (e.key === '?') { toggleShortcutsPanel(); e.preventDefault(); }
      if (e.key === 'h' || e.key === 'H') { openHabitModal(); e.preventDefault(); }
      if (e.key === 't' || e.key === 'T') { openTaskModal(); e.preventDefault(); }
      if (e.key === 'p' || e.key === 'P') { togglePomo(); e.preventDefault(); }
      if (e.key === '1') showView('dashboard', null);
      if (e.key === '2') showView('habits', null);
      if (e.key === '3') showView('tasks', null);
      if (e.key === '4') showView('schedule', null);
      if (e.key === '5') showView('settings', null);
    }
  });
  document.addEventListener('click', e => {
    const menu = document.getElementById('avatarMenu');
    const avatar = document.getElementById('headerAvatar');
    if (menu && avatar && !avatar.contains(e.target)) closeAvatarMenu();
    const langDrop = document.getElementById('langDropdown');
    const langWrap = document.getElementById('langWrap');
    if (langDrop && langWrap && !langWrap.contains(e.target)) closeLangMenu();
  });

  requestNotifPermission();
  lucide.createIcons();

  // Onboarding first visit
  if (!localStorage.getItem('f2026_onboarded')) {
    setTimeout(startOnboarding, 800);
  }
}

function renderAll() {
  renderHabits(); renderWeek(); renderTasks(); renderTasksPage(); renderSchedule();
  updateStats(); renderGoals(); renderProductivity(); renderMotivation(); renderAchievements();
  renderPomoHistory();
  lucide.createIcons();
}

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════
function showView(name, el) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(name + 'View').classList.add('active');
  document.querySelectorAll('.topnav-item').forEach(i => i.classList.remove('active'));
  document.querySelectorAll('.mobile-nav-item').forEach(i => i.classList.remove('active'));
  const desktopItem = document.querySelector(`.topnav-item[data-view="${name}"]`);
  if (desktopItem) desktopItem.classList.add('active');
  const mobileItem = document.querySelector(`.mobile-nav-item[data-mview="${name}"]`);
  if (mobileItem) mobileItem.classList.add('active');
  if (name === 'settings') { renderUserManagement(); renderSettingsView(); }
  if (name === 'habits')   { renderHabits(); renderWeek(); }
  if (name === 'tasks')    renderTasksPage();
}

function toggleShortcutsPanel() {
  const panel = document.getElementById('shortcutsPanel');
  if (!panel) return;
  panel.classList.toggle('open');
}
function toggleMobileMenu() {
  const dd = document.getElementById('mobileDropdown');
  const iconEl = document.getElementById('mobileMenuIcon');
  const isOpen = dd.classList.contains('open');
  dd.classList.toggle('open', !isOpen);
  if (iconEl) { iconEl.setAttribute('data-lucide', isOpen ? 'menu' : 'x'); lucide.createIcons(); }
}
function closeMobileMenu() {
  document.getElementById('mobileDropdown').classList.remove('open');
  const iconEl = document.getElementById('mobileMenuIcon');
  if (iconEl) { iconEl.setAttribute('data-lucide', 'menu'); lucide.createIcons(); }
}
function toggleAvatarMenu() { document.getElementById('avatarMenu').classList.toggle('open'); }
function closeAvatarMenu()  { document.getElementById('avatarMenu')?.classList.remove('open'); }

// ═══════════════════════════════════════════
// STATS
// ═══════════════════════════════════════════
function updateStats() {
  const done       = habits.filter(h => h.done).length;
  const total      = habits.length;
  const activeTasks = tasks.filter(t => !t.done).length;
  const urgentTasks = tasks.filter(t => t.priority === 'urgent' && !t.done).length;
  const doneTasks   = tasks.filter(t => t.done).length;

  const el = id => document.getElementById(id);
  if (el('statHabits'))  el('statHabits').textContent  = `${done}/${total}`;
  if (el('statTasks'))   el('statTasks').textContent   = activeTasks;
  if (el('statTasks2'))  el('statTasks2').textContent  = activeTasks;
  if (el('statAulas'))   el('statAulas').textContent   = events.length;
  if (el('statUrgent'))  el('statUrgent').textContent  = urgentTasks;
  if (el('statUrgent2')) el('statUrgent2').textContent = urgentTasks;
  if (el('statDone'))    el('statDone').textContent    = doneTasks;

  // Highlight urgent card if there are urgent tasks
  const urgCard = document.querySelector('.urgent-card');
  if (urgCard) urgCard.style.borderColor = urgentTasks > 0 ? 'rgba(244,63,94,0.4)' : '';
}

// ═══════════════════════════════════════════
// PRODUTIVIDADE — Barras da semana
// ═══════════════════════════════════════════
function renderProductivity() {
  const el = document.getElementById('prodBars');
  if (!el) return;
  const day = today.getDay();
  const baseMonday = new Date(today);
  baseMonday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  const DAYS_SHORT = ['D','S','T','Q','Q','S','S'];
  let html = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(baseMonday);
    d.setDate(baseMonday.getDate() + i);
    const ds = d.toISOString().split('T')[0];
    const isToday = ds === todayStr();
    let count = 0;
    habits.forEach(h => { const k = `${ds}_h${h.id}`; if (weekChecks[k]) count++; });
    if (isToday) count = habits.filter(h => h.done).length;
    const maxH = habits.length || 1;
    const pct = Math.round((count / maxH) * 100);
    const dayLabel = DAYS_SHORT[(baseMonday.getDay() + i) % 7];
    html += `<div class="prod-bar-wrap">
      <div class="prod-bar${isToday ? ' today' : ''}" style="height:${Math.max(pct, 3)}%"></div>
      <div class="prod-day">${dayLabel}</div>
    </div>`;
  }
  el.innerHTML = html;
}

// ═══════════════════════════════════════════
// METAS
// ═══════════════════════════════════════════
function renderGoals() {
  const el = document.getElementById('goalsContainer');
  if (!el) return;
  const doneTasks   = tasks.filter(t => t.done).length;
  const totalTasks  = tasks.length || 1;
  const doneHabits  = habits.filter(h => h.done).length;
  const totalHabits = habits.length || 1;
  const maxStreak   = habits.reduce((m, h) => Math.max(m, h.streak || 0), 0);
  const goals = [
    { name: t('goals.tasks'),  val: doneTasks,  max: Math.max(totalTasks, 10),  color: 'var(--secondary)' },
    { name: t('goals.habits'), val: doneHabits, max: totalHabits,               color: 'var(--accent)' },
    { name: t('goals.streak'), val: maxStreak,  max: Math.max(maxStreak, 7),    color: 'var(--accent4)' },
  ];
  el.innerHTML = goals.map(g => {
    const pct = Math.min(Math.round((g.val / g.max) * 100), 100);
    return `<div class="goal-item">
      <div class="goal-header">
        <span class="goal-name">${g.name}</span>
        <span class="goal-pct">${pct}%</span>
      </div>
      <div class="goal-track"><div class="goal-fill" style="width:${pct}%;background:${g.color}"></div></div>
      <div class="goal-sub">${g.val} / ${g.max}</div>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════════
// HÁBITOS
// ═══════════════════════════════════════════
function habitHTML(h) {
  const streakBadge = h.streak > 1 ? `<span class="streak-badge">🔥 ${h.streak}</span>` : '';
  return `
    <div class="habit-item ${h.done ? 'done' : ''}" id="hi-${h.id}">
      <button class="hchk" onclick="toggleHabit(${h.id}, event)"><i data-lucide="check"></i></button>
      <span class="h-emoji"><i data-lucide="${h.e || 'star'}"></i></span>
      <span class="h-label" contenteditable="true" spellcheck="false"
            onblur="renameHabit(${h.id}, this)"
            onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur();}">${h.label}</span>
      ${streakBadge}
      <button class="habit-del" onclick="deleteHabit(${h.id})"><i data-lucide="x"></i></button>
    </div>`;
}

function renderHabits() {
  const emptyHTML = `<div class="empty-state">
    <div class="empty-icon"><i data-lucide="target"></i></div>
    <div class="empty-title">${t('habits.empty_title')}</div>
    <div class="empty-sub">${t('habits.empty_sub')}</div>
  </div>`;
  const html = habits.length === 0 ? emptyHTML : habits.map(habitHTML).join('');
  ['habitList','habitList2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  });
  updateProgress(); updateStats(); renderGoals(); renderProductivity(); renderMotivation();
  lucide.createIcons();
}

function toggleHabit(id, event) {
  const h = habits.find(x => x.id === id);
  if (!h) return;
  h.done = !h.done;
  h.streak = h.done ? (h.streak || 0) + 1 : Math.max(0, (h.streak || 1) - 1);
  const ds = todayStr();
  weekChecks[`${ds}_h${h.id}`] = h.done;
  persist(); renderHabits(); renderWeek();

  // Particle burst on completion
  if (h.done && event) {
    const rect = event.currentTarget.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    // Animate the item
    setTimeout(() => {
      const el = document.getElementById(`hi-${id}`);
      if (el) { el.classList.add('just-done'); setTimeout(() => el.classList.remove('just-done'), 400); }
    }, 50);
  }

  toast(h.done ? `${h.label} ${t('toast.completed')}` : `${h.label} desmarcado`, h.done ? 'success' : 'info', 2000);
  checkAchievements();
}

function renameHabit(id, el) {
  const h = habits.find(x => x.id === id);
  if (!h) return;
  const val = el.textContent.trim();
  if (!val) { el.textContent = h.label; return; }
  h.label = val; persist();
}

function deleteHabit(id) {
  const h = habits.find(x => x.id === id);
  if (!h) return;
  const snapshot = [...habits];
  habits = habits.filter(x => x.id !== id);
  persist(); renderHabits();
  pushUndo(`Hábito "${h.label}" removido`, () => {
    habits = snapshot; persist();
  });
}

function updateProgress() {
  const done = habits.filter(h => h.done).length;
  const total = habits.length;
  const pct = total ? `${(done / total) * 100}%` : '0%';
  ['','2'].forEach(sfx => {
    const txt = document.getElementById('progTxt' + sfx);
    const bar = document.getElementById('progBar' + sfx);
    if (txt) txt.textContent = `${done} / ${total}`;
    if (bar) bar.style.width = pct;
  });
}

// ═══════════════════════════════════════════
// SEMANA — Notion Database Style
// ═══════════════════════════════════════════
function renderWeek() {
  const day = today.getDay();
  const baseMonday = new Date(today);
  baseMonday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));
  const monday = new Date(baseMonday);
  monday.setDate(baseMonday.getDate() + weekOffset * 7);

  const isCurrent = weekOffset === 0;
  const MONTHS = t('months');
  const sun = new Date(monday); sun.setDate(monday.getDate() + 6);
  const navLabel = isCurrent
    ? t('habits.weekLabel')
    : `${monday.getDate()} ${MONTHS[monday.getMonth()].toUpperCase()} – ${sun.getDate()} ${MONTHS[sun.getMonth()].toUpperCase()}`;

  ['weekNavLabel','weekNavLabel2'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = navLabel;
    el.classList.toggle('current', isCurrent);
  });
  ['weekNext','weekNext2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = weekOffset >= 0;
  });

  function buildHead() {
    let ths = `<th><div class="ndb-th ndb-th-name"><i data-lucide="layout-list"></i> Nome</div></th>`;
    ths += `<th><div class="ndb-th"><i data-lucide="calendar"></i> Data</div></th>`;
    habits.forEach(h => { ths += `<th><div class="ndb-th" title="${h.label}"><i data-lucide="${h.e || 'star'}"></i></div></th>`; });
    return `<tr>${ths}</tr>`;
  }

  function buildRows() {
    let rows = '';
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday); d.setDate(monday.getDate() + i);
      const ds = d.toISOString().split('T')[0];
      const isToday = ds === todayStr();
      const MONTHS2 = t('months');
      const dateLabel = `${d.getDate()} ${MONTHS2[d.getMonth()].toUpperCase()}`;
      let tds = `<td><div class="ndb-name-cell">
        <span class="ndb-day-label">Hábitos diários</span>
        ${isToday ? '<span class="today-badge">HOJE</span>' : ''}
      </div></td>`;
      tds += `<td class="ndb-date-cell">${dateLabel}</td>`;
      habits.forEach(h => {
        const k = `${ds}_h${h.id}`;
        const checked = isToday ? h.done : (weekChecks[k] || false);
        tds += `<td class="ndb-check-cell">
          <div class="wchk ${checked ? 'checked' : ''}" onclick="toggleWeekHabit('${ds}',${h.id},this)" title="${h.label}">
            <i data-lucide="check"></i>
          </div>
        </td>`;
      });
      rows += `<tr class="${isToday ? 'ndb-today' : ''}">${tds}</tr>`;
    }
    return rows;
  }

  [['weekHead','weekBody'],['weekHead2','weekBody2']].forEach(([hid,bid]) => {
    const hEl = document.getElementById(hid);
    const bEl = document.getElementById(bid);
    if (hEl) hEl.innerHTML = buildHead();
    if (bEl) bEl.innerHTML = buildRows();
  });
  lucide.createIcons();
}

function shiftWeek(dir) { weekOffset += dir; if (weekOffset > 0) weekOffset = 0; renderWeek(); }

function toggleWeekHabit(ds, habitId, el) {
  const k = `${ds}_h${habitId}`;
  weekChecks[k] = !weekChecks[k];
  el.classList.toggle('checked', weekChecks[k]);
  if (ds === todayStr()) {
    const h = habits.find(x => x.id === habitId);
    if (h) { h.done = weekChecks[k]; persist(); renderHabits(); renderWeek(); return; }
  }
  persist(); lucide.createIcons();
}

// ═══════════════════════════════════════════
// TAREFAS — Smart sorting
// ═══════════════════════════════════════════
function sortedTasks(list) {
  return [...list].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
    if (b.priority === 'urgent' && a.priority !== 'urgent') return 1;
    if (a.date && b.date) return a.date.localeCompare(b.date);
    if (a.date) return -1; if (b.date) return 1;
    return 0;
  });
}

function taskHTML(t_item) {
  const TAGS = { mat:['tag-mat', t('modal.tags.mat')], prazo:['tag-prazo', t('modal.tags.prazo')], proj:['tag-proj', t('modal.tags.proj')], estudo:['tag-estudo', t('modal.tags.estudo')] };
  const [tc, tl] = TAGS[t_item.tag] || ['tag-mat', ''];
  const overdueClass = !t_item.done && isOverdue(t_item.date) ? 'overdue' : '';
  const dateClass = !t_item.done && isOverdue(t_item.date) ? 'task-date overdue' : 'task-date';
  const dateLabel = t_item.date ? `📅 ${fmtDate(t_item.date)}${isOverdue(t_item.date) && !t_item.done ? ' ⚠️' : ''}` : '';
  return `
    <div class="task-item ${t_item.done ? 'done' : ''} ${overdueClass}" id="task-${t_item.id}"
         draggable="true"
         ondragstart="taskDragStart(event,${t_item.id})"
         ondragover="taskDragOver(event)"
         ondrop="taskDrop(event,${t_item.id})"
         ondragend="taskDragEnd(event)">
      <div class="task-drag-handle" title="Arrastar"><i data-lucide="grip-vertical"></i></div>
      <div class="tcheck" onclick="toggleTask(${t_item.id}, event)"><i data-lucide="check"></i></div>
      <div class="task-body">
        <div class="task-name" contenteditable="true"
             onblur="renameTask(${t_item.id}, this)"
             onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur();}">${t_item.name}</div>
        <div class="task-meta">
          <span class="ttag ${tc}">${tl}</span>
          ${t_item.priority === 'urgent' ? `<span class="tprio">🚨 ${t('modal.urgent')}</span>` : ''}
          ${t_item.date ? `<span class="${dateClass}">${dateLabel}</span>` : ''}
        </div>
      </div>
      <button class="task-del" onclick="deleteTask(${t_item.id})"><i data-lucide="x"></i></button>
    </div>`;
}

function getFilteredTasks(filter, search) {
  let list = tasks;
  if (filter === 'done') list = tasks.filter(x => x.done);
  else if (filter !== 'todas') list = tasks.filter(x => x.status === filter && !x.done);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(x => x.name.toLowerCase().includes(q) || (x.tag && t(`modal.tags.${x.tag}`).toLowerCase().includes(q)));
  }
  return sortedTasks(list);
}

function renderTasks() {
  const el = document.getElementById('taskList');
  if (!el) return;
  const list = getFilteredTasks(taskFilter, taskSearch);
  if (!list.length) {
    el.innerHTML = `<div class="empty-state">
      <div class="empty-icon"><i data-lucide="check-square"></i></div>
      <div class="empty-title">${t('tasks.empty_title')}</div>
      <div class="empty-sub">${t('tasks.empty_sub')}</div>
    </div>`;
  } else {
    el.innerHTML = list.map(taskHTML).join('');
  }
  updateStats(); renderGoals();
  lucide.createIcons();
}

function renderTasksPage() {
  const el = document.getElementById('taskListPage');
  if (!el) return;
  const list = getFilteredTasks(taskFilterPage, taskSearchPage);
  if (!list.length) {
    el.innerHTML = `<div class="empty-state">
      <div class="empty-icon"><i data-lucide="check-square"></i></div>
      <div class="empty-title">${t('tasks.empty_title')}</div>
      <div class="empty-sub">${t('tasks.empty_sub')}</div>
    </div>`;
  } else {
    el.innerHTML = list.map(taskHTML).join('');
  }
  lucide.createIcons();
}

function toggleTask(id, event) {
  const task = tasks.find(x => x.id === id);
  if (!task) return;
  task.done = !task.done; task.status = task.done ? 'done' : 'pendente';
  persist(); renderTasks(); renderTasksPage(); updateStats(); renderGoals();

  if (task.done && event) {
    const rect = event.currentTarget.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'var(--accent)');
  }

  toast(task.done ? `✅ ${task.name} ${t('toast.completed')}` : `${task.name} desmarcada`, task.done ? 'success' : 'info', 2000);
  checkAchievements();
}

function renameTask(id, el) {
  const task = tasks.find(x => x.id === id);
  if (!task) return;
  const val = el.textContent.trim();
  if (!val) { el.textContent = task.name; return; }
  task.name = val; persist();
}

function deleteTask(id) {
  const task = tasks.find(x => x.id === id);
  if (!task) return;
  const snapshot = [...tasks];
  tasks = tasks.filter(x => x.id !== id);
  persist(); renderTasks(); renderTasksPage(); updateStats(); renderGoals();
  pushUndo(`Tarefa "${task.name}" removida`, () => {
    tasks = snapshot; persist();
  });
}

function filterTasks(f, el) {
  taskFilter = f;
  document.querySelectorAll('#dashboardView .fchip').forEach(c => c.classList.remove('active'));
  if (el) el.classList.add('active');
  renderTasks();
}

function filterTasksPage(f, el) {
  taskFilterPage = f;
  document.querySelectorAll('#tasksView .fchip').forEach(c => c.classList.remove('active'));
  if (el) el.classList.add('active');
  renderTasksPage();
}

function searchTasks(q) {
  taskSearch = q;
  renderTasks();
}

function searchTasksPage(q) {
  taskSearchPage = q;
  renderTasksPage();
}

function quickAddTask(e) {
  if (e.key !== 'Enter') return;
  const inp = document.getElementById('quickTaskInput');
  const name = inp.value.trim();
  if (!name) return;
  const isUrgent = e.shiftKey;
  const newTask = { id: tid++, name, tag: 'estudo', date: todayStr(), status: 'pendente', priority: isUrgent ? 'urgent' : '', done: false };
  tasks.unshift(newTask);
  inp.value = ''; persist(); renderTasks(); renderTasksPage(); updateStats(); renderGoals();
  toast(`${isUrgent ? '🚨 ' : ''}${name} ${t('toast.created')}`, 'success', 2000);
  // Animate new item
  setTimeout(() => {
    const el = document.getElementById(`task-${newTask.id}`);
    if (el) { el.classList.add('just-added'); setTimeout(() => el.classList.remove('just-added'), 500); }
  }, 30);
  checkAchievements();
}

function quickAddTaskPage(e) {
  if (e.key !== 'Enter') return;
  const inp = document.getElementById('quickTaskInput2');
  const name = inp.value.trim();
  if (!name) return;
  const isUrgent = e.shiftKey;
  const newTask = { id: tid++, name, tag: 'estudo', date: todayStr(), status: 'pendente', priority: isUrgent ? 'urgent' : '', done: false };
  tasks.unshift(newTask);
  inp.value = ''; persist(); renderTasks(); renderTasksPage(); updateStats(); renderGoals();
  toast(`${isUrgent ? '🚨 ' : ''}${name} ${t('toast.created')}`, 'success', 2000);
  checkAchievements();
}

// ═══════════════════════════════════════════
// QUICK ADD — PAINEL
// ═══════════════════════════════════════════
let qaTab = 'task';

function switchQATab(tab) {
  qaTab = tab;
  document.querySelectorAll('.qa-tab').forEach(el => el.classList.toggle('active', el.dataset.qa === tab));
  document.querySelectorAll('.qa-pane').forEach(el => el.classList.toggle('hidden', el.dataset.qaPane !== tab));
}

function quickAddHabit(e) {
  if (e.key !== 'Enter') return;
  const inp = document.getElementById('qaHabitInput');
  const name = inp.value.trim();
  if (!name) return;
  habits.push({ id: hid++, e: 'star', label: name, done: false, streak: 0 });
  inp.value = ''; persist(); renderHabits();
  toast(`${name} ${t('toast.created')}`, 'success', 2000);
}

function quickAddSchedule(e) {
  if (e.key !== 'Enter') return;
  const inp = document.getElementById('qaScheduleInput');
  const name = inp.value.trim();
  if (!name) return;
  openEventModal();
  setTimeout(() => { document.getElementById('evName').value = name; }, 50);
  inp.value = '';
}

// ═══════════════════════════════════════════
// DRAG AND DROP — Tarefas
// ═══════════════════════════════════════════
function taskDragStart(e, id) {
  _dragSrcId = id;
  e.currentTarget.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
}
function taskDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  e.currentTarget.classList.add('drag-over');
}
function taskDragEnd(e) {
  e.currentTarget.classList.remove('dragging');
  document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
}
function taskDrop(e, targetId) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  if (_dragSrcId === targetId) return;
  const srcIdx = tasks.findIndex(x => x.id === _dragSrcId);
  const tgtIdx = tasks.findIndex(x => x.id === targetId);
  if (srcIdx === -1 || tgtIdx === -1) return;
  const [moved] = tasks.splice(srcIdx, 1);
  tasks.splice(tgtIdx, 0, moved);
  persist(); renderTasks(); renderTasksPage();
}

// ═══════════════════════════════════════════
// HORÁRIO DE AULAS
// ═══════════════════════════════════════════
function renderSchedule() {
  const grid = document.getElementById('scheduleGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const DAYS = t('schedule.days');
  const todayDow = today.getDay();
  const dowMap = [1,2,3,4,5];

  const corner = document.createElement('div');
  corner.className = 'sch-cell sch-header'; grid.appendChild(corner);

  DAYS.forEach((d, i) => {
    const h = document.createElement('div');
    const isTodayCol = dowMap[i] === todayDow;
    h.className = 'sch-cell sch-header' + (isTodayCol ? ' today-col' : '');
    h.textContent = d; grid.appendChild(h);
  });

  TIMES.forEach((time, slot) => {
    const tc = document.createElement('div');
    tc.className = 'sch-cell sch-time';
    tc.innerHTML = time.replace('–','<br>'); grid.appendChild(tc);

    for (let day = 0; day < 5; day++) {
      const cell = document.createElement('div');
      const isTodayCol = dowMap[day] === todayDow;
      cell.className = 'sch-cell sch-slot' + (isTodayCol ? ' today-col' : '');
      const ev = events.find(e => e.day === day && e.slot === slot);

      if (ev) {
        const evDiv = document.createElement('div');
        evDiv.className = 'sch-event';
        evDiv.style.background = ev.c;
        evDiv.style.borderLeft = `3px solid ${ev.b}`;
        evDiv.innerHTML = `
          <input class="ev-name" value="${ev.name}"
                 onblur="renameEvent(${ev.id}, this)"
                 onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur();}">
          <div class="ev-time">${time.split('–')[0]}</div>
          <button class="ev-del" onclick="deleteEvent(${ev.id})">✕</button>`;
        cell.appendChild(evDiv);
      } else {
        const hint = document.createElement('div');
        hint.className = 'sch-add-hint'; hint.textContent = '+';
        cell.appendChild(hint);
        cell.addEventListener('click', () => {
          document.getElementById('evDay').value  = day;
          document.getElementById('evSlot').value = slot;
          const chk = document.getElementById('evUseCustomTime');
          if (chk) { chk.checked = false; toggleCustomTimeFields(); }
          openEventModal();
        });
      }
      grid.appendChild(cell);
    }
  });

  // Custom-time events below grid
  const customEvents = events.filter(e => e.slot === CUSTOM_SLOT);
  const customContainer = document.getElementById('scheduleCustomEvents');
  if (customContainer) {
    if (!customEvents.length) {
      customContainer.innerHTML = '';
    } else {
      const DAYS = t('schedule.days');
      customContainer.innerHTML = '<div class="sch-custom-title">Horários personalizados</div>'
        + customEvents.map(ev => {
          const dayName = DAYS[ev.day] || '';
          return '<div class="sch-custom-event" style="border-left:3px solid ' + ev.b + ';background:' + ev.c + '">'
            + '<span class="sch-custom-day">' + dayName + '</span>'
            + '<span class="sch-custom-time">' + (ev.customTime || 'Personalizado') + '</span>'
            + '<span class="sch-custom-name">' + ev.name + '</span>'
            + '<button class="ev-del" style="position:static;color:var(--muted);opacity:1;" onclick="deleteEvent(' + ev.id + ')">✕</button>'
            + '</div>';
        }).join('');
    }
  }
  updateStats();
}

function renameEvent(id, el) {
  const ev = events.find(x => x.id === id);
  if (!ev) return;
  const val = el.value.trim();
  if (!val) { el.value = ev.name; return; }
  ev.name = val; persist();
}

function deleteEvent(id) {
  const ev = events.find(x => x.id === id);
  if (!ev) return;
  const snapshot = [...events];
  events = events.filter(x => x.id !== id);
  persist(); renderSchedule();
  pushUndo(`Aula "${ev.name}" removida`, () => {
    events = snapshot; persist();
  });
}

// ═══════════════════════════════════════════
// POMODORO
// ═══════════════════════════════════════════
const POMO_MODES = { focus: 25 * 60, break: 5 * 60 };
let pomoMode = 'focus';
let pomoTime = POMO_MODES.focus;
let pomoRunning = false;
let pomoInterval = null;
let pomoSessions = 0;
let pomoSessionsData = {};
const POMO_CIRCUMFERENCE = 2 * Math.PI * 54;

function loadPomoSettings() {
  const fi = document.getElementById('pomoFocusInput');
  const bi = document.getElementById('pomoBreakInput');
  const si = document.getElementById('pomoSoundToggle');
  if (fi) fi.value = pomoFocusMins;
  if (bi) bi.value = pomoBreakMins;
  if (si) si.checked = pomoSoundOn;
}

function savePomoSettings() {
  const fi = document.getElementById('pomoFocusInput');
  const bi = document.getElementById('pomoBreakInput');
  const si = document.getElementById('pomoSoundToggle');
  const fm = parseInt(fi?.value) || 25;
  const bm = parseInt(bi?.value) || 5;
  const snd = si?.checked !== false;
  pomoFocusMins = Math.max(1, Math.min(90, fm));
  pomoBreakMins = Math.max(1, Math.min(30, bm));
  pomoSoundOn   = snd;
  POMO_MODES.focus = pomoFocusMins * 60;
  POMO_MODES.break = pomoBreakMins * 60;
  uSet('pomoFocusMins', pomoFocusMins);
  uSet('pomoBreakMins', pomoBreakMins);
  uSet('pomoSoundOn', pomoSoundOn);
  // Reset timer with new duration
  clearInterval(pomoInterval); pomoRunning = false;
  pomoTime = POMO_MODES[pomoMode];
  renderPomo();
  // Update tab labels
  document.querySelectorAll('.pomo-tab').forEach(tab => {
    if (tab.dataset.mode === 'focus') tab.textContent = `Foco ${pomoFocusMins}min`;
    if (tab.dataset.mode === 'break') tab.textContent = `Pausa ${pomoBreakMins}min`;
  });
  toast('Pomodoro configurado!', 'success', 2000);
}

function openPomoSettings() {
  const fm = document.getElementById('pomoFocusModal');
  const bm = document.getElementById('pomoBreakModal');
  const sm = document.getElementById('pomoSoundModal');
  if (fm) fm.value = pomoFocusMins;
  if (bm) bm.value = pomoBreakMins;
  if (sm) sm.checked = pomoSoundOn;
  openModal('pomoSettingsModal');
}

function applyPomoSettings() {
  const fm = parseInt(document.getElementById('pomoFocusModal')?.value) || 25;
  const bm = parseInt(document.getElementById('pomoBreakModal')?.value) || 5;
  const snd = document.getElementById('pomoSoundModal')?.checked !== false;
  pomoFocusMins = Math.max(1, Math.min(90, fm));
  pomoBreakMins = Math.max(1, Math.min(30, bm));
  pomoSoundOn   = snd;
  POMO_MODES.focus = pomoFocusMins * 60;
  POMO_MODES.break = pomoBreakMins * 60;
  uSet('pomoFocusMins', pomoFocusMins);
  uSet('pomoBreakMins', pomoBreakMins);
  uSet('pomoSoundOn', pomoSoundOn);
  clearInterval(pomoInterval); pomoRunning = false;
  pomoTime = POMO_MODES[pomoMode];
  renderPomo();
  closeModal('pomoSettingsModal');
  loadPomoSettings();
  toast(`Pomodoro: ${pomoFocusMins}min foco / ${pomoBreakMins}min pausa`, 'success', 2500);
}

function loadPomoSessionsData() {
  pomoSessionsData = uGet('pomoSessionsData', {});
  pomoSessions = pomoSessionsData[todayStr()] || 0;
}

function savePomoSession() {
  const k = todayStr();
  pomoSessionsData[k] = (pomoSessionsData[k] || 0) + 1;
  pomoSessions = pomoSessionsData[k];
  uSet('pomoSessionsData', pomoSessionsData);
}

function renderPomoHistory() {
  const el = document.getElementById('pomoHistoryBars');
  if (!el) return;
  const day = today.getDay();
  const baseMonday = new Date(today);
  baseMonday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));
  const DAYS_SHORT = ['D','S','T','Q','Q','S','S'];
  let maxVal = 1;
  const vals = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(baseMonday); d.setDate(baseMonday.getDate() + i);
    const ds = d.toISOString().split('T')[0];
    const count = ds === todayStr() ? pomoSessions : (pomoSessionsData[ds] || 0);
    vals.push({ count, ds, dow: (baseMonday.getDay() + i) % 7 });
    if (count > maxVal) maxVal = count;
  }
  el.innerHTML = vals.map(({ count, ds, dow }) => {
    const pct = Math.round((count / maxVal) * 100);
    const isToday = ds === todayStr();
    return '<div class="pomo-hist-bar-wrap" title="' + count + ' sessões">'
      + '<div class="pomo-hist-bar' + (isToday ? ' today' : '') + '" style="height:' + Math.max(pct, 3) + '%"></div>'
      + '<div class="pomo-hist-day">' + DAYS_SHORT[dow] + '</div>'
      + '</div>';
  }).join('');
}

function renderPomo() {
  const timeEl  = document.getElementById('pomoTime');
  const labelEl = document.getElementById('pomoLabel');
  const fillEl  = document.getElementById('pomoFill');
  const sessEl  = document.getElementById('pomoSessions');
  const startEl = document.getElementById('pomoBtnStart');
  if (!timeEl) return;

  const total = POMO_MODES[pomoMode];
  const mins = Math.floor(pomoTime / 60);
  const secs = pomoTime % 60;
  timeEl.textContent = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
  labelEl.textContent = t(`pomodoro.${pomoMode === 'focus' ? 'focus' : 'breakLabel'}`);
  timeEl.classList.toggle('pomo-running-pulse', pomoRunning);

  if (fillEl) {
    const progress = pomoTime / total;
    fillEl.style.strokeDasharray = POMO_CIRCUMFERENCE;
    fillEl.style.strokeDashoffset = POMO_CIRCUMFERENCE * (1 - progress);
    fillEl.classList.toggle('break', pomoMode === 'break');
  }
  if (sessEl) sessEl.textContent = `${pomoSessions} ${t('pomodoro.sessions')}`;
  if (startEl) startEl.textContent = pomoRunning ? t('pomodoro.pause') : t('pomodoro.start');
}

function togglePomo() {
  if (pomoRunning) {
    clearInterval(pomoInterval); pomoRunning = false;
  } else {
    requestNotifPermission();
    pomoRunning = true;
    pomoInterval = setInterval(() => {
      pomoTime--;
      if (pomoTime <= 0) {
        clearInterval(pomoInterval); pomoRunning = false;
        if (pomoMode === 'focus') {
          savePomoSession();
          notifyPomo(t('pomodoro.focusDone'));
          toast(t('pomodoro.focusDone'), 'success', 6000);
          switchPomoMode('break');
        } else {
          notifyPomo(t('pomodoro.breakDone'));
          toast(t('pomodoro.breakDone'), 'info', 4000);
          switchPomoMode('focus');
        }
        return;
      }
      renderPomo();
    }, 1000);
  }
  renderPomo();
}

function switchPomoMode(mode) {
  clearInterval(pomoInterval); pomoRunning = false;
  pomoMode = mode;
  pomoTime = POMO_MODES[mode];
  document.querySelectorAll('.pomo-tab').forEach(el => el.classList.toggle('active', el.dataset.mode === mode));
  renderPomo();
}

function resetPomo() {
  clearInterval(pomoInterval); pomoRunning = false;
  pomoTime = POMO_MODES[pomoMode];
  renderPomo();
}

// ═══════════════════════════════════════════
// CONFIGURAÇÕES
// ═══════════════════════════════════════════
function renderSettingsView() {
  const nameInp = document.getElementById('settingDisplayName');
  if (nameInp) {
    const users = getUsers();
    nameInp.value = users[_currentUser]?.displayName || _currentUser;
  }
  // Apply density buttons state
  const saved = localStorage.getItem('f2026_density') || 'comfortable';
  applyDensity(saved, false);
  loadPomoSettings();
}

function saveDisplayName() {
  const inp = document.getElementById('settingDisplayName');
  const val = inp?.value.trim();
  if (!val) return;
  const users = getUsers();
  if (users[_currentUser]) { users[_currentUser].displayName = val; saveUsers(users); }
  const menuName = document.getElementById('avatarMenuName');
  if (menuName) menuName.textContent = val;
  const avatarEl = document.getElementById('headerAvatar');
  if (avatarEl) avatarEl.childNodes[0].textContent = val[0].toUpperCase();
  toast(t('toast.dataSaved'), 'success', 2000);
}

async function changePassword() {
  const cur = document.getElementById('curPw').value;
  const nw  = document.getElementById('newPw').value;
  const cf  = document.getElementById('confPw').value;
  const msg = document.getElementById('pwMsg');
  const valid = await validateLogin(_currentUser, cur);
  if (!valid.ok) { msg.style.color = 'var(--accent3)'; msg.textContent = valid.error; return; }
  if (!nw) { msg.style.color = 'var(--accent3)'; msg.textContent = 'Digite a nova senha.'; return; }
  if (nw.length < 4) { msg.style.color = 'var(--accent3)'; msg.textContent = 'Senha muito curta (mín. 4).'; return; }
  if (nw !== cf) { msg.style.color = 'var(--accent3)'; msg.textContent = 'As senhas não coincidem.'; return; }
  const users = getUsers();
  users[_currentUser].passwordHash = await hashPassword(nw);
  saveUsers(users);
  msg.style.color = 'var(--accent)'; msg.textContent = t('toast.passwordChanged');
  ['curPw','newPw','confPw'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
}

function exportData() {
  const data = { habits, tasks, events, weekChecks };
  const a = document.createElement('a');
  a.href = 'data:application/json,' + encodeURIComponent(JSON.stringify(data, null, 2));
  a.download = `atlas_${_currentUser}.json`;
  a.click(); toast(t('toast.dataExported'), 'success');
}

function clearData() {
  confirmDialog('Limpar todos os dados?', 'Hábitos, tarefas e aulas serão apagados permanentemente.', '🗑️', () => {
    habits = []; tasks = []; events = []; weekChecks = {};
    hid = 1; tid = 1; eid = 1;
    persist(); renderAll();
    toast(t('toast.dataCleared'), 'info');
  });
}

function renderUserManagement() {
  const users = getUsers();
  const container = document.getElementById('userManageList');
  if (!container) return;
  container.innerHTML = Object.keys(users).map(u => `
    <div class="user-manage-item">
      <div class="user-avatar" style="width:30px;height:30px;font-size:12px;background:${users[u].avatarColor||'var(--accent)'}">
        ${(users[u].displayName||u)[0].toUpperCase()}
      </div>
      <div class="user-manage-name">${users[u].displayName || u}</div>
      ${u === _currentUser ? '<span class="user-manage-you">Você</span>' : ''}
      ${u !== _currentUser ? `<button class="btn btn-danger btn-sm" onclick="confirmDeleteUser('${u}')">Remover</button>` : ''}
    </div>
  `).join('');
}

function confirmDeleteUser(username) {
  confirmDialog(`Remover perfil "${username}"?`, 'Todos os dados desse perfil serão apagados permanentemente.', '⚠️', () => {
    const users = getUsers();
    delete users[username]; saveUsers(users); wipeUser(username);
    renderUserManagement(); toast(t('toast.userRemoved'), 'info');
  });
}

// ═══════════════════════════════════════════
// MODAIS
// ═══════════════════════════════════════════
function openModal(id) {
  const el = document.getElementById(id); if (!el) return;
  el.classList.add('open');
  setTimeout(() => el.querySelector('input, select, textarea')?.focus(), 80);
}
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

function openHabitModal() {
  document.getElementById('habitName').value = '';
  document.querySelectorAll('.eopt').forEach(e => e.classList.remove('selected'));
  document.querySelector('.eopt[data-e="sun"]')?.classList.add('selected');
  selEmoji = 'sun'; openModal('habitModal'); lucide.createIcons();
}

function openTaskModal() {
  document.getElementById('taskName').value = '';
  document.getElementById('taskDate').value = todayStr();
  document.getElementById('taskPriority').value = '';
  document.getElementById('taskStatus').value = 'pendente';
  openModal('taskModal');
}

function openEventModal() {
  document.getElementById('evName').value = ''; openModal('eventModal');
}

function pickEmoji(el) {
  document.querySelectorAll('.eopt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected'); selEmoji = el.dataset.e;
}

function pickEvColor(el) {
  document.querySelectorAll('#evColorPicker .ev-color').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected'); selEvColor = { c: el.dataset.c, b: el.dataset.b };
}

function addHabit() {
  const inp = document.getElementById('habitName');
  const name = inp.value.trim();
  if (!name) { inp.classList.add('input-error'); setTimeout(() => inp.classList.remove('input-error'), 1000); return; }
  habits.push({ id: hid++, e: selEmoji, label: name, done: false, streak: 0 });
  persist(); closeModal('habitModal'); renderHabits(); toast(`${name} ${t('toast.created')}`, 'success');
  checkAchievements();
}

function addTask() {
  const inp = document.getElementById('taskName');
  const name = inp.value.trim();
  if (!name) { inp.classList.add('input-error'); setTimeout(() => inp.classList.remove('input-error'), 1000); return; }
  const status = document.getElementById('taskStatus').value;
  const newTask = {
    id: tid++, name,
    tag:      document.getElementById('taskTag').value,
    date:     document.getElementById('taskDate').value,
    status, priority: document.getElementById('taskPriority').value,
    done: status === 'done',
  };
  tasks.unshift(newTask);
  persist(); closeModal('taskModal'); renderTasks(); renderTasksPage(); updateStats(); renderGoals();
  toast(`${name} ${t('toast.created')}`, 'success');
  checkAchievements();
}

function addEvent() {
  const inp = document.getElementById('evName');
  const name = inp.value.trim();
  if (!name) { inp.classList.add('input-error'); setTimeout(() => inp.classList.remove('input-error'), 1000); return; }
  const day = parseInt(document.getElementById('evDay').value);
  const useCustom = document.getElementById('evUseCustomTime')?.checked;
  let slot, customTime = '';
  if (useCustom) {
    const start = document.getElementById('evCustomStart')?.value;
    const end   = document.getElementById('evCustomEnd')?.value;
    if (!start || !end) { toast('Informe o horário de início e fim.', 'error'); return; }
    customTime = start + '–' + end;
    slot = CUSTOM_SLOT;
  } else {
    slot = parseInt(document.getElementById('evSlot').value);
    if (events.find(e => e.day === day && e.slot === slot)) { toast(t('toast.scheduleConflict'), 'error'); return; }
  }
  events.push({ id: eid++, name, day, slot, customTime, c: selEvColor.c, b: selEvColor.b });
  persist(); closeModal('eventModal'); renderSchedule(); toast(`${name} ${t('toast.created')}`, 'success');
}

function toggleCustomTimeFields() {
  const useCustom = document.getElementById('evUseCustomTime')?.checked;
  const slotField   = document.getElementById('evSlotField');
  const customField = document.getElementById('evCustomTimeField');
  if (slotField)   slotField.style.display   = useCustom ? 'none' : '';
  if (customField) customField.style.display  = useCustom ? '' : 'none';
}

// ═══════════════════════════════════════════
// BOOTSTRAP
// ═══════════════════════════════════════════
initTheme();
initLang();

(function init() {
  const savedSession = sGet('session');
  const users = getUsers();
  if (savedSession && users[savedSession]) {
    _currentUser = savedSession;
    loadUserData();
    document.getElementById('loginScreen').style.display = 'none';
    showApp();
  } else {
    const hasUsers = ensureDefaultUser();
    if (hasUsers) renderLoginScreen();
  }
})();

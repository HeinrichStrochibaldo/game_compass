const STORAGE_KEY='gamecompass-v2';
const ROLLBACK_KEY='gamecompass-before-0.5.1';
const LEGACY_STORAGE_KEY='gamecompass-v1';
let state={version:DATA_VERSION,games:BASE.map(legacyGame),theme:'auto',catalogLayout:'list',mode:'extra',moods:[],quick:'all',recent:[],historyNotes:''};
let storageBlocked=false;
// Optimistic concurrency: never overwrite another tab's unseen writes.
let storageBaseline=null;
function loadSaved(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY)??localStorage.getItem(LEGACY_STORAGE_KEY);
    storageBaseline=raw;
    if(raw===null)return;
    const saved=migrateData(JSON.parse(raw));
    state={...saved,games:mergeCatalog(saved.games)};
  }catch(error){
    storageBlocked=true;
    alert('Не удалось загрузить сохранение. Показан исходный каталог. Автосохранение заблокировано; прежние данные не перезаписаны. Восстанови проверенную резервную копию или выполни подтверждённый сброс.');
  }
}
loadSaved();
function persist(candidate,replace=false){
  if(storageBlocked&&!replace)throw new Error('Сохранение заблокировано после ошибки загрузки');
  const serialized=JSON.stringify(migrateData(candidate));
  const current=localStorage.getItem(STORAGE_KEY)??localStorage.getItem(LEGACY_STORAGE_KEY);
  if(!replace&&current!==storageBaseline)throw new Error('Данные изменились в другой вкладке. Обнови страницу, чтобы не затереть чужие правки.');
  if(localStorage.getItem(ROLLBACK_KEY)===null){
    const raw=localStorage.getItem(STORAGE_KEY)??localStorage.getItem(LEGACY_STORAGE_KEY);
    if(raw!==null)localStorage.setItem(ROLLBACK_KEY,raw);
  }
  localStorage.setItem(STORAGE_KEY,serialized);
  storageBaseline=serialized;
  storageBlocked=false;
}

/*i18n-head*/const _l=(()=>{try{return{ru:1,en:2}[localStorage.getItem('hk-lang')]||0}catch{return 0}})(),_a=_l?'→':'←',_T=/*@@T@@*/[];
const _and=/Android/.test(navigator.userAgent),_ax={
'המכשיר הזה לא תומך בנעילה עם Face ID':['המכשיר הזה לא תומך בנעילה עם טביעת אצבע או פנים'],
'הנעילה פועלת. בפתיחה הבאה יתבקש Face ID':['הנעילה פועלת. בפתיחה הבאה תתבקש טביעת אצבע או זיהוי פנים','Блокировка включена. При следующем открытии понадобится отпечаток или лицо','The lock is on. Your fingerprint or face will be asked for next time'],
'האפליקציה תיפתח בלי Face ID':['האפליקציה תיפתח בלי נעילה','Приложение будет открываться без блокировки','The app will open without a lock'],
'פתיחה עם Face ID':['פתיחה עם טביעת אצבע או פנים','Открыть отпечатком или лицом','Open with fingerprint or face'],
'אין חיבור. נסה Face ID, או סיסמה כשיהיה אינטרנט.':['אין חיבור. נסה טביעת אצבע, או סיסמה כשיהיה אינטרנט.','Нет связи. Попробуйте отпечаток, а пароль — когда появится интернет.','No connection. Try your fingerprint, or your password once you’re online.'],
'האפליקציה תבקש Face ID בכל פתיחה, ואחרי דקה ברקע. צריך להפעיל בכל טלפון בנפרד.':['האפליקציה תבקש טביעת אצבע או זיהוי פנים בכל פתיחה, ואחרי דקה ברקע. צריך להפעיל בכל טלפון בנפרד.','Приложение будет просить отпечаток или лицо при каждом открытии и через минуту в фоне. Включается на каждом телефоне отдельно.','The app will ask for your fingerprint or face each time you open it, and after a minute in the background. Turn it on separately on each phone.'],
'הפעלת Face ID':['הפעלת הנעילה','Включить блокировку','Turn on the lock'],
'נעילה עם Face ID':['נעילה עם טביעת אצבע או פנים','Блокировка отпечатком или лицом','Lock with fingerprint or face']};
if(_and)for(const x of _T){const y=_ax[x[0]];if(y)for(let i=0;i<3;i++)if(y[i])x[i]=y[i]}
const _t=(i,...a)=>_T[i][_l].replace(/\{(\d+)(?::([gpnl])((?:\|[^}|]*)*))?\}/g,(_,n,m,f)=>{const x=a[n];if(!m)return x;const s=String(x);
 /* רוסית: חודש בהטיה הנכונה, ומספר עם צורת הרבים */
 if(m==='l')return _l>1?s:s.toLowerCase();if(m==='g')return _l>1?s:s.toLowerCase().replace(/[ьй]$/,'я').replace(/т$/,'та');if(m==='p')return _l>1?s:(/^ф/i.test(s)?'в ':'в ')+s.toLowerCase().replace(/[ьй]$/,'е').replace(/т$/,'те');
 const w=f.slice(1).split('|'),k=Math.abs(parseInt(x))||0;return x+' '+(_l>1?w[k===1?0:1]:k%10===1&&k%100!==11?w[0]:k%10>1&&k%10<5&&(k%100<10||k%100>20)?w[1]:w[2])});
document.documentElement.lang=['he','ru','en'][_l];document.documentElement.dir=_l?'ltr':'rtl';if(_l)document.querySelector('link[rel=manifest]')?.setAttribute('href',['','app-ru.webmanifest','app-en.webmanifest'][_l]);if(_l)document.title=['','Мои деньги','My Money'][_l];
/* הטקסטים הקבועים של הדף */
const _st={'הכסף שלי':['Мои деньги','My Money'],'טוען':['Загрузка','Loading'],'אזור':['Раздел','Section'],'עבודה':['Работа','Work'],'הוצאות':['Расходы','Expenses'],'הגדרות':['Настройки','Settings'],'ביטול וביצוע שוב':['Отмена и повтор','Undo and redo'],'צעד אחורה':['Шаг назад','Undo'],'צעד קדימה':['Шаг вперёд','Redo'],'של מי':['Чьё','Whose'],'ראשי':['Меню','Main'],'חודש קודם':['Предыдущий месяц','Previous month'],'חודש הבא':['Следующий месяц','Next month'],'טוען את הנתונים שלך…':['Загружаем ваши данные…','Loading your data…']};
const _sp=r=>{if(!_l)return;const w=document.createTreeWalker(r,5);let n=w.currentNode;do{if(n.nodeType===3){const t=_st[n.data.trim()];if(t)n.data=n.data.replace(n.data.trim(),t[_l-1])}else for(const a of['aria-label','placeholder']){const t=_st[n.getAttribute?.(a)];if(t)n.setAttribute(a,t[_l-1])}}while(n=w.nextNode());
 const b=r.querySelector?.('#sp b');if(b&&!b.dataset.l){b.dataset.l=1;b.style.direction='ltr';b.innerHTML=[..._st['הכסף שלי'][_l-1]].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}};

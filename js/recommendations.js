const Recommendation=(()=>{
function done(g){return g.progress==='completed'}function h(g,context){if(!g.hours)return 0;return Math.round(g.hours*(context.mode==='story'?.65:context.mode==='all'?1.8:1))}function owned(g){return g.owned!=='no'&&!(g.owned==='unknown'&&g.legacyUnowned)}
function seriesNext(g,context){const s=context.games.filter(x=>x.series&&x.series===g.series).sort((a,b)=>a.id-b.id);const idx=s.findIndex(x=>x.id===g.id);return idx>=0?s[idx+1]:null}
function lastPlayed(context){return context.games.filter(done).sort((a,b)=>{if(a.date&&b.date)return b.date.localeCompare(a.date);if(a.date)return -1;if(b.date)return 1;if(a.order&&b.order)return b.order-a.order;if(a.order)return -1;if(b.order)return 1;return 0})}
function rank(g,context){let score=0,why=[];if(done(g)||!owned(g))return -999;let last=lastPlayed(context)[0];if(last&&last.genre===g.genre){score-=4;why.push('смена жанра поможет отдохнуть')}else if(last){score+=3;why.push('смена жанра после '+last.name)}if(g.screen==='oled'||g.screen==='pc3'){score-=7;why.push('лучше дождаться обновления')}else score+=3;if(g.hours<=16){score+=3;why.push('короткая игра без большого обязательства')}if(g.series){const earlier=context.games.filter(x=>x.series===g.series&&x.id<g.id).sort((a,b)=>a.id-b.id);if(earlier.length&&done(earlier[earlier.length-1])){score+=8;why.unshift('продолжение пройденной части')}else if(earlier.length&&!done(earlier[earlier.length-1])){score-=12;why.push('сначала предыдущая часть')}}if(g.name==='Detroit: Become Human')score+=3;if(g.name==='Firewatch')score+=2;return {score,why}}
function recList(context){return context.games.map(g=>({g,r:rank(g,context)})).filter(x=>x.r!==-999).sort((a,b)=>b.r.score-a.r.score)}
function moodScore(g,context){const ranked=rank(g,context);if(ranked===-999)return -999;let tags=context.moods,score=ranked.score;for(let t of tags){if(t==='На один вечер')score+=g.hours<=8?8:-3;if(t==='Сюжет')score+=['adventure','rpg'].includes(g.genre)?5:0;if(t==='Без напряжения')score+=['adventure','indie','racing'].includes(g.genre)?6:-2;if(t==='Хочу экшен')score+=['action','shooter'].includes(g.genre)?7:0;if(t==='Хочу испугаться')score+=g.genre==='horror'?9:0;if(t==='Большой мир')score+=['rpg','survival'].includes(g.genre)?6:0;if(t==='Сложный вызов')score+=['Elden Ring','Lords of the Fallen','Devil May Cry 5','Bloodborne'].includes(g.name)?8:0;if(t==='Гонки')score+=g.genre==='racing'?12:0;if(t==='Вдвоём')score+=g.name.includes('LEGO')?12:0;if(t==='Кооператив')score+=['Outriders','Baldur’s Gate 3','Warhammer 40,000: Space Marine 2'].includes(g.name)?9:0;if(t==='Продолжение серии')score+=g.series&&context.games.some(x=>x.series===g.series&&x.id<g.id&&done(x))?10:0;if(t==='Сменить жанр')score+=g.genre!==lastPlayed(context)[0]?.genre?5:0;if(t==='До OLED')score+=!['oled','pc3'].includes(g.screen)?5:0;if(t==='На месяц')score+=g.hours>30?7:0}return score}
function matchesMood(g,context){return context.moods.every(t=>{switch(t){
case 'На один вечер':return g.hours>0&&g.hours<=8;
case 'Сюжет':return ['adventure','rpg'].includes(g.genre);
case 'Без напряжения':return ['adventure','indie','racing'].includes(g.genre);
case 'Хочу экшен':return ['action','shooter'].includes(g.genre);
case 'Хочу испугаться':return g.genre==='horror';
case 'Большой мир':return ['rpg','survival'].includes(g.genre);
case 'Сложный вызов':return ['Elden Ring','Lords of the Fallen','Devil May Cry 5','Bloodborne'].includes(g.name);
case 'Гонки':return g.genre==='racing';
case 'Вдвоём':return g.name.includes('LEGO');
case 'Кооператив':return ['Outriders','Baldur’s Gate 3','Warhammer 40,000: Space Marine 2'].includes(g.name);
case 'Продолжение серии':return !!g.series&&context.games.some(x=>x.series===g.series&&x.id<g.id&&done(x));
case 'Сменить жанр':return g.genre!==lastPlayed(context)[0]?.genre;
case 'До OLED':return !['oled','pc3'].includes(g.screen);
case 'На месяц':return g.hours>30;
default:return false;
}})}
function performance(g){if(g.screen==='console')return 'Нет нативной версии Windows; производительность ПК1 неприменима.';if(g.screen==='pc3')return 'Требовательная игра: лучше дождаться ПК3. RTX 3080 может потребовать DLSS, снижения RT и настроек, особенно в 4K.';if(g.screen==='oled')return 'Лучше смотреть на OLED ради контраста и тёмных сцен. На RTX 3080 разумно ориентироваться на 1440p или 4K с DLSS/снижением настроек.';if(['Starfield','Dragon’s Dogma 2','Baldur’s Gate 3','Lords of the Fallen'].includes(g.name))return 'Возможны просадки и ограничения CPU/VRAM. Рекомендуется 1440p с настройкой графики.';return 'Предварительный прогноз: комфортный 1440p, часто возможен 4K с настройками. Точные FPS и 1% low не измерены.'}

return {done,owned,h,seriesNext,lastPlayed,rank,recList,moodScore,matchesMood,performance};
})();

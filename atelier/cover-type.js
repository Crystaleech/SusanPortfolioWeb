// The title illustrations and the playable backdrops have independent crops.
window.PocketPlayfields={milk:window.PocketScenes.milk,five:window.PocketScenes.five};
window.CoverLettering=(()=>{
  const name=(primary,alternate)=>'<span class="cover-name">'+primary+'</span><span class="cover-caption">'+alternate+'</span>';
  const five=()=>name([...'五行之争'].map(x=>'<i>'+x+'</i>').join(''),'Five Elemental Clash');
  const moderator=zh=>zh?name('审核员<br>模拟器','Moderator'):name('Moderator','审核员模拟器');
  const milk=zh=>zh?name('牛奶人乱斗','Milk Man Crushing'):name('Milk Man <br>Crushing','牛奶人乱斗');
  return {five,milk,moderator};
})();



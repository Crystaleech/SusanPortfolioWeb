// Film length, music entry and fade in seconds. Also used by the offline mixer.
(function(){
const cues={
  zhuguang:{"duration":9.6,"enter":6.42,"bpm":72,"meter":3,"bars":16,"wet":0.29,"tail":3.8,"mix":-26.3,"fx":0.89,"fade":1.74},
  wonder:{"duration":9.35,"enter":6.451,"bpm":64,"meter":4,"bars":10,"wet":0.28,"tail":3.7,"mix":-26.2,"fx":0.66,"fade":1.82},
  court:{"duration":9,"enter":6.084,"bpm":72,"meter":3,"bars":16,"wet":0.24,"tail":2.84,"mix":-25,"fx":1,"fade":1.95},
  moderator:{"duration":9.1,"enter":6.506,"bpm":94,"meter":4,"bars":16,"wet":0.14,"tail":1.65,"mix":-26.1,"fx":1,"fade":1.75},
  magnets:{"duration":8.8,"enter":6.31,"bpm":99,"meter":4,"bars":16,"wet":0.21,"tail":1.92,"mix":-25.6,"fx":0.91,"fade":1.42},
  vere:{"duration":9.2,"enter":6.357,"bpm":104,"meter":4,"bars":16,"wet":0.2,"tail":2.4,"mix":-25.4,"fx":1,"fade":1.81},
  milk:{"duration":8.65,"enter":5.994,"bpm":114,"meter":4,"bars":16,"wet":0.12,"tail":1.27,"mix":-25,"fx":1,"fade":1.41},
  five:{"duration":9.05,"enter":6.154,"bpm":74,"meter":4,"bars":12,"wet":0.26,"tail":3.12,"mix":-26.4,"fx":1,"fade":1.84},
  sushi:{"duration":8.7,"enter":6.133,"bpm":102,"meter":4,"bars":16,"wet":0.14,"tail":1.71,"mix":-25.6,"fx":0.92,"fade":1.53},
  bitter:{"duration":9.6,"enter":6.192,"bpm":58,"meter":4,"bars":10,"wet":0.31,"tail":4.32,"mix":-26.8,"fx":0.76,"fade":2.22},
  evacuation:{"duration":9.35,"enter":6.508,"bpm":64,"meter":4,"bars":12,"wet":0.28,"tail":3.96,"mix":-26.8,"fx":1.08,"fade":2.04}
};
if(typeof module!=="undefined"&&module.exports)module.exports=cues;else window.PocketScore=cues;
})();

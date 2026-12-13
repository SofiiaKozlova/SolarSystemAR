/* A-Frame solar system model used by the AR marker scene. */
(function(){
  const planets=[
    {id:'mercury',texture:'mercury.jpg',radius:.12,orbit:1.15,period:9000},
    {id:'venus',texture:'venus.jpg',radius:.18,orbit:1.75,period:13000},
    {id:'earth',texture:'earth.jpg',radius:.20,orbit:2.45,period:17000},
    {id:'mars',texture:'mars.jpg',radius:.16,orbit:3.15,period:22000},
    {id:'jupiter',texture:'jupiter.jpg',radius:.42,orbit:4.25,period:30000},
    {id:'saturn',texture:'saturn.jpg',radius:.36,orbit:5.55,period:38000},
    {id:'uranus',texture:'uranus.jpg',radius:.27,orbit:6.75,period:46000},
    {id:'neptune',texture:'neptune.jpg',radius:.26,orbit:7.9,period:54000}
  ];
  function make(tag,attrs){const node=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,v));return node;}
  function build(container,{compact=true}={}){
    if(!container)return;
    const factor=compact?.48:1;
    const sun=make('a-sphere',{radius:.58,material:'src: #tex-sun; emissive: #ff9a2c; emissiveIntensity: .65; roughness: .8'});
    container.appendChild(sun);
    container.appendChild(make('a-sphere',{radius:.72,material:'color: #ff8a28; opacity: .10; transparent: true; side: double'}));
    planets.forEach(p=>{
      const r=p.orbit*factor;
      container.appendChild(make('a-torus',{radius:r,'radius-tubular':.009,rotation:'90 0 0',material:'color: #7185b8; opacity: .38; transparent: true'}));
      const pivot=make('a-entity',{animation:`property: rotation; to: 0 360 0; dur: ${p.period}; easing: linear; loop: true`});
      const body=make('a-sphere',{position:`${r} 0 0`,radius:p.radius*.72,material:`src: #tex-${p.id}; roughness: .9`,class:'clickable'});
      body.setAttribute('animation__spin','property: rotation; to: 0 360 0; dur: 7000; easing: linear; loop: true');
      pivot.appendChild(body);
      if(p.id==='earth'){
        pivot.appendChild(make('a-sphere',{position:`${r} 0 0`,radius:p.radius*.735,material:'src: #tex-earth-clouds; transparent: true; opacity: .43; depthWrite: false'}));
      }
      if(p.id==='saturn'){
        const ring=make('a-ring',{position:`${r} 0 0`,radiusInner:p.radius*.92,radiusOuter:p.radius*1.62,rotation:'-68 0 12',material:'src: #tex-saturn-ring; transparent: true; side: double; opacity: .95'});
        pivot.appendChild(ring);
      }
      container.appendChild(pivot);
    });
  }
  window.SolarSystemAR={planets,build};
})();

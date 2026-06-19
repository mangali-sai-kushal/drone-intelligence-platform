import * as THREE from 'three';
  import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
  
  import gsap from 'gsap';


  let camera, scene, renderer;
  let geometry, material, mesh;


  const loader = new GLTFLoader();

let model;
let controls;



  // init
  export function init() {
    
  camera = new THREE.PerspectiveCamera( 70, window.innerWidth / window.innerHeight, 0.01, 10 );
  camera.position.z = 5;
  camera.rotation.z = 1;
  scene = new THREE.Scene();


  const ambientLight = new THREE.AmbientLight( 0xffffff, 5 );
  scene.add( ambientLight );
  loader.load( '/models/drone/scene.gltf', function ( gltf ) {
   model = gltf.scene;
    model.scale.set(0.45, 0.45, 0.45);
    gsap.to(camera.position,{z:1,duration:1.5,
      ease:"back.out(1.7)",
      
    })
    gsap.to(camera.rotation,{z:0,
      duration:1,
      })
      gsap.to(model.rotation,{
        x:1,
        duration:1,
        delay:1
      })
      gsap.to(model.rotation,{
        y:Math.PI*1.75,
        duration:2,
        delay:1,
        ease:"back.out(1.7)"
      })


      gsap.to(model.scale,{
        delay:1,
        x:.25
        ,y:.25
        ,z:.25
        ,duration:1
        ,ease:"back.out(1.7)"
      })


    gsap.to(model.position,{
      x:0.35,
    y:0.25,
    duration:1,
    delay:1,
    
    })
    gsap.to(model.rotation,{
      y:Math.PI/2,
      duration:1,
      delay:1.5,
      repeat:-1,
      yoyo:true,
      ease:"power1.inOut"
      
    })
    gsap.to(model.position,{
      x:0.60,
    y:0.08,
    duration:1,
    delay:1.5,
    
    
    })
  


    scene.add( model );
  }, undefined, function ( error ) {


    console.error( error );
  } );


  renderer = new THREE.WebGLRenderer( { antialias: true } );
  renderer.setSize( window.innerWidth, window.innerHeight );


    




  renderer.setAnimationLoop( animate );


renderer.setClearColor(0x272727, 1);



const container = document.getElementById('drone-container');

container.appendChild(renderer.domElement);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setClearColor(0x000000, 0);
window.addEventListener("resize", () => {

  const container =
  document.getElementById("drone-container");

  camera.aspect =
  container.clientWidth /
  container.clientHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );
});;


  }


  // animation


  function animate( time ) {

    renderer.render( scene, camera );


  }
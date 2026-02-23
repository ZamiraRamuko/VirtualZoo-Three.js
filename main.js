// Import necessary modules
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

// Select the canvas element
const canvas = document.querySelector("canvas.webgl");

// Create a GLTFLoader instance
const gltfLoader = new GLTFLoader();

// Create a scene
const scene = new THREE.Scene();

// Load sky texture
const skyTexture = new THREE.TextureLoader().load("assets/sky.png");
scene.background = skyTexture;

// Define mixer variables
let mixer = null;
let zooMixer = null;
let cowMixer = null;
let giraffeMixer = null;
let horseMixer = null;

// Define variables for loaded models
let zoo = null;
let rhino = null;
let giraffe = null;
let garden = null;
let bird = null;
let horse_stable = null;
let horse = null;
let farm = null;
let cow = null;

// Load models and set up animations and interaction
gltfLoader.load(
  "assets/singapore_zoo/scene.gltf",
  (gltf) => {
    zoo = gltf.scene;
    zoo.scale.set(100, 100, 100);
    zoo.position.set(-40, 5, 20);
    scene.add(zoo);

    if (gltf.animations && gltf.animations.length > 0) {
      zooMixer = new THREE.AnimationMixer(zoo);

      for (let i = 0; i < gltf.animations.length; i++) {
        const action = zooMixer.clipAction(gltf.animations[i]);
        action.play();
      }
    }

    const planeGeometry = new THREE.PlaneGeometry(200, 200);
    const textureLoader = new THREE.TextureLoader();
    const planeTexture = textureLoader.load("assets/Grass1600x1600.jpg");
    planeTexture.wrapS = THREE.RepeatWrapping;
    planeTexture.wrapT = THREE.RepeatWrapping;
    planeTexture.repeat.set(10, 10);
    const planeMaterial = new THREE.MeshStandardMaterial({ map: planeTexture });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 5;
    scene.add(plane);

    // Create wooden fence
    const fenceGeometry = new THREE.BoxGeometry(200, 10, 2);
    const fenceTexture = new THREE.TextureLoader().load(
      "assets/wood_texture.webp"
    );
    const fenceMaterial = new THREE.MeshStandardMaterial({ map: fenceTexture });
    const fence1 = new THREE.Mesh(fenceGeometry, fenceMaterial);
    const fence2 = new THREE.Mesh(fenceGeometry, fenceMaterial);
    const fence3 = new THREE.Mesh(fenceGeometry, fenceMaterial);
    const fence4 = new THREE.Mesh(fenceGeometry, fenceMaterial);

    // Position the fence around the plane
    fence1.position.set(0, 5, 100);
    fence2.position.set(0, 5, -100);
    fence3.position.set(-100, 5, 0);
    fence3.rotation.y = Math.PI / 2;
    fence4.position.set(100, 5, 0);
    fence4.rotation.y = Math.PI / 2;

    // Add the fence to the scene
    scene.add(fence1);
    scene.add(fence2);
    scene.add(fence3);
    scene.add(fence4);
  },
  undefined,
  (error) => {
    console.error("Zoo GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/rhino/scene.gltf",
  (gltf) => {
    rhino = gltf.scene;
    rhino.scale.set(0.03, 0.03, 0.03);
    rhino.position.set(-0.5, 0, 0);
    if (zoo) {
      zoo.add(rhino);
    } else {
      scene.add(rhino);
    }
    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(rhino);

      for (let i = 0; i < gltf.animations.length; i++) {
        const action = mixer.clipAction(gltf.animations[i]);
        action.play();
      }
    }

    const rhinoSound = new Audio("sound/rhino_sound_effect.mp3");
    let isPlaying = false;

    rhinoSound.addEventListener("canplaythrough", function () {
      console.log("Rhino sound is ready to play.");
    });

    function playRhinoSound() {
      if (!isPlaying) {
        rhinoSound.currentTime = 0;
        rhinoSound.play();
        isPlaying = true;
      }
    }

    function pauseRhinoSound() {
      if (isPlaying) {
        rhinoSound.pause();
        isPlaying = false;
      }
    }

    canvas.addEventListener("click", (event) => {
      const mouse = new THREE.Vector2(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects([rhino], true);

      if (intersects.length > 0) {
        playRhinoSound();
        const modal = document.createElement("div");
        modal.classList.add("modal");

        const paragraph = document.createElement("p");
        paragraph.textContent =
          "The rhino is a large, herbivorous mammal known for its distinct horn.";

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.addEventListener("click", () => {
          pauseRhinoSound();
          modal.remove();
        });

        modal.appendChild(paragraph);
        modal.appendChild(closeButton);

        document.body.appendChild(modal);
      }
    });
  },
  undefined,
  (error) => {
    console.error("Rhino GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/giraffe/scene.gltf",
  (gltf) => {
    giraffe = gltf.scene;
    giraffe.scale.set(0.1, 0.1, 0.1);
    giraffe.position.set(30, 5, 12);
    scene.add(giraffe);

    if (gltf.animations && gltf.animations.length > 0) {
      giraffeMixer = new THREE.AnimationMixer(giraffe);

      for (let i = 0; i < gltf.animations.length; i++) {
        const action = giraffeMixer.clipAction(gltf.animations[i]);
        action.play();
      }
    }

    const giraffeSound = new Audio("sound/giraffe.mp3");
    let isGiraffePlaying = false;

    giraffeSound.addEventListener("canplaythrough", function () {
      console.log("Giraffe sound is ready to play.");
    });

    function playGiraffeSound() {
      if (!isGiraffePlaying) {
        giraffeSound.currentTime = 0;
        giraffeSound.play();
        isGiraffePlaying = true;
      }
    }

    function pauseGiraffeSound() {
      if (isGiraffePlaying) {
        giraffeSound.pause();
        isGiraffePlaying = false;
      }
    }

    canvas.addEventListener("click", (event) => {
      const mouse = new THREE.Vector2(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects([giraffe], true);

      if (intersects.length > 0) {
        playGiraffeSound();
        const modal = document.createElement("div");
        modal.classList.add("modal");

        const paragraph = document.createElement("p");
        paragraph.textContent =
          "The giraffe is a tall African mammal with a long neck and legs.";

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.addEventListener("click", () => {
          pauseGiraffeSound();
          modal.remove();
        });

        modal.appendChild(paragraph);
        modal.appendChild(closeButton);

        document.body.appendChild(modal);
      }
    });
  },
  undefined,
  (error) => {
    console.error("Giraffe GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/garden/scene.gltf",
  (gltf) => {
    garden = gltf.scene;
    garden.scale.set(100, 100, 100);
    garden.position.set(50, 5, 10);
    scene.add(garden);
  },
  undefined,
  (error) => {
    console.error("Garden GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/bird/scene.gltf",
  (gltf) => {
    bird = gltf.scene;
    bird.scale.set(20, 20, 20);
    bird.position.set(0, 5, 0);
    scene.add(bird);

    const birdSound = new Audio("sound/bird.mp3");
    let isBirdPlaying = false;

    birdSound.addEventListener("canplaythrough", function () {
      console.log("Bird sound is ready to play.");
    });

    function playBirdSound() {
      if (!isBirdPlaying) {
        birdSound.currentTime = 0;
        birdSound.play();
        isBirdPlaying = true;
      }
    }

    function pauseBirdSound() {
      if (isBirdPlaying) {
        birdSound.pause();
        isBirdPlaying = false;
      }
    }

    canvas.addEventListener("click", (event) => {
      const mouse = new THREE.Vector2(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects([bird], true);

      if (intersects.length > 0) {
        playBirdSound();
        const modal = document.createElement("div");
        modal.classList.add("modal");

        const paragraph = document.createElement("p");
        paragraph.textContent =
          "The bird, with its vibrant plumage and melodious songs, adds color and charm to the natural world, captivating observers with its grace and freedom in flight.";

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.addEventListener("click", () => {
          pauseBirdSound();
          modal.remove();
        });

        modal.appendChild(paragraph);
        modal.appendChild(closeButton);

        document.body.appendChild(modal);
      }
    });
  },
  undefined,
  (error) => {
    console.error("Bird GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/horse_stable/scene.gltf",
  (gltf) => {
    horse_stable = gltf.scene;
    horse_stable.scale.set(0.5, 0.5, 0.5);
    horse_stable.rotation.set(0, 80, 0);
    horse_stable.position.set(-20, 5, -80);
    scene.add(horse_stable);
  },
  undefined,
  (error) => {
    console.error("Horse Stable GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/horse/scene.gltf",
  (gltf) => {
    horse = gltf.scene;
    horse.scale.set(0.03, 0.03, 0.03);
    horse.position.set(-17, 5, -90); // Adjust position as needed
    scene.add(horse);

    if (gltf.animations && gltf.animations.length > 0) {
      horseMixer = new THREE.AnimationMixer(horse);

      for (let i = 0; i < gltf.animations.length; i++) {
        const action = horseMixer.clipAction(gltf.animations[i]);
        action.play();
      }
    }

    const horseSound = new Audio("sound/horse.mp3"); // Assuming you have a horse sound file named horse.mp3
    let isHorsePlaying = false;

    horseSound.addEventListener("canplaythrough", function () {
      console.log("Horse sound is ready to play.");
    });

    function playHorseSound() {
      if (!isHorsePlaying) {
        horseSound.currentTime = 0;
        horseSound.play();
        isHorsePlaying = true;
      }
    }

    function pauseHorseSound() {
      if (isHorsePlaying) {
        horseSound.pause();
        isHorsePlaying = false;
      }
    }

    canvas.addEventListener("click", (event) => {
      const mouse = new THREE.Vector2(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects([horse], true);

      if (intersects.length > 0) {
        playHorseSound();
        const modal = document.createElement("div");
        modal.classList.add("modal");

        const paragraph = document.createElement("p");
        paragraph.textContent =
          "The horse, a majestic and noble creature, symbolizes freedom and strength, captivating hearts with its beauty and grace.";

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.addEventListener("click", () => {
          pauseHorseSound();
          modal.remove();
        });

        modal.appendChild(paragraph);
        modal.appendChild(closeButton);

        document.body.appendChild(modal);
      }
    });
  },
  undefined,
  (error) => {
    console.error("Horse GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/farm/scene.gltf",
  (gltf) => {
    farm = gltf.scene;
    farm.scale.set(2, 2, 2);
    farm.rotation.set(0, 84.5, 0);
    farm.position.set(-75, 5, -50);
    scene.add(farm);
  },
  undefined,
  (error) => {
    console.error("Farm GLTF Loading error:", error);
  }
);

gltfLoader.load(
  "assets/cow/scene.gltf",
  (gltf) => {
    cow = gltf.scene;
    cow.scale.set(10, 10, 10);
    cow.position.set(-60, 5, -40);
    scene.add(cow);

    if (gltf.animations && gltf.animations.length > 0) {
      cowMixer = new THREE.AnimationMixer(cow);

      for (let i = 0; i < gltf.animations.length; i++) {
        const action = cowMixer.clipAction(gltf.animations[i]);
        action.play();
      }
    }
    const cowSound = new Audio("sound/cow.mp3");
    let isCowPlaying = false;

    cowSound.addEventListener("canplaythrough", function () {
      console.log("Cow sound is ready to play.");
    });

    function playCowSound() {
      if (!isCowPlaying) {
        cowSound.currentTime = 0;
        cowSound.play();
        isCowPlaying = true;
      }
    }

    function pauseCowSound() {
      if (isCowPlaying) {
        cowSound.pause();
        isCowPlaying = false;
      }
    }

    canvas.addEventListener("click", (event) => {
      const mouse = new THREE.Vector2(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects([cow], true);

      if (intersects.length > 0) {
        playCowSound();
        const modal = document.createElement("div");
        modal.classList.add("modal");

        const paragraph = document.createElement("p");
        paragraph.textContent =
          "The cow, a revered creature in many cultures worldwide, holds a significant place in human history and agriculture.";

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.addEventListener("click", () => {
          pauseCowSound();
          modal.remove();
        });

        modal.appendChild(paragraph);
        modal.appendChild(closeButton);

        document.body.appendChild(modal);
      }
    });
  },

  undefined,
  (error) => {
    console.error("Cow GLTF Loading error:", error);
  }
);

// Add rain effect
const rainCount = 1000;
const raindrops = [];
const raindropGeometry = new THREE.SphereGeometry(0.02, 8, 8);
const raindropMaterial = new THREE.MeshBasicMaterial({ color: 0x729ce9 });

for (let i = 0; i < rainCount; i++) {
  const raindrop = new THREE.Mesh(raindropGeometry, raindropMaterial);
  raindrop.position.set(
    Math.random() * 100 - 50,
    Math.random() * 50,
    Math.random() * 100 - 50
  );
  raindrops.push(raindrop);
  scene.add(raindrop);
}

// Add lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 3, 0);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Set up camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 50;
camera.position.y = 45;
camera.lookAt(0, 0, 0);
scene.add(camera);

// Set up renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Add button to take the quiz
const button = document.createElement("button");
button.textContent = "Take Quiz";
button.classList.add("quiz-button");
button.style.position = "absolute";
button.style.top = "20px";
button.style.right = "20px";
button.style.zIndex = "999";
document.body.appendChild(button);

// Add event listener to button
button.addEventListener("click", () => {
  window.location.href =
    "https://docs.google.com/forms/d/e/1FAIpQLScXp7aEAFEgLnC-X73cHZPVZ9RT9I_alu_oE9NeuL_wvfauug/viewform?usp=dialog";
});

// Add orbit controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.25;
controls.screenSpacePanning = false;
controls.maxPolarAngle = Math.PI / 2;

// Define animation function
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  if (mixer) {
    mixer.update(0.01);
  }
  if (zooMixer) {
    zooMixer.update(0.01);
  }
  if (cowMixer) {
    cowMixer.update(0.01);
  }
  if (giraffeMixer) {
    giraffeMixer.update(0.01);
  }
  if (horseMixer) {
    horseMixer.update(0.01);
  }
  raindrops.forEach((raindrop) => {
    raindrop.position.y -= 0.1;
    if (raindrop.position.y < -5) {
      raindrop.position.y = 50;
    }
  });
  renderer.render(scene, camera);
}

// Call the animate function
animate();

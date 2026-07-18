import * as THREE from "three";

import Canvas from "../canvas/Canvas";
import AlgorithmManager from "../algorithms/AlgorithmManager";
import ControlPanel from "../ui/ControlPanel";


export class SceneManager {


    constructor(){


        this.scene = new THREE.Scene();


        this.scene.background =
            new THREE.Color(0xf4f4f4);



        this.camera =
            new THREE.OrthographicCamera(
                -12,
                12,
                12,
                -12,
                0.1,
                100
            );


        this.camera.position.set(
            0,
            0,
            10
        );


        this.camera.lookAt(
            0,
            0,
            0
        );



        this.renderer =
            new THREE.WebGLRenderer({
                antialias:true
            });



        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );



        document.body.appendChild(
            this.renderer.domElement
        );



        // Sistema de desenho
        this.canvas =
            new Canvas(this.scene);



        // Gerenciador dos algoritmos
        this.algorithmManager =
            new AlgorithmManager();




        // Interface
        this.panel =
            new ControlPanel(
                (params)=>{

                    this.canvas.clear();


                    const points =
                    this.algorithmManager.execute(
                        params
                    );


                    this.canvas.drawPoints(
                        points
                    );


                }
            );



        this.animate();


    }



    animate(){


        requestAnimationFrame(
            ()=>this.animate()
        );


        this.renderer.render(
            this.scene,
            this.camera
        );


    }


}
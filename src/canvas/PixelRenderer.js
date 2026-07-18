import * as THREE from "three";


export default class PixelRenderer {


    constructor(scene){

        this.scene = scene;


        this.maxPixels = 50000;


        this.geometry =
            new THREE.PlaneGeometry(
                0.9,
                0.9
            );


        this.material =
            new THREE.MeshBasicMaterial({
                color:0x000000
            });


        this.mesh =
            new THREE.InstancedMesh(
                this.geometry,
                this.material,
                this.maxPixels
            );


        this.scene.add(this.mesh);


        this.matrix =
            new THREE.Matrix4();


        this.count = 0;


    }



    drawPixel(x,y){


        this.matrix.makeTranslation(
            x,
            y,
            0
        );


        this.mesh.setMatrixAt(
            this.count,
            this.matrix
        );


        this.count++;


        this.mesh.count=this.count;


        this.mesh.instanceMatrix.needsUpdate=true;


    }



    clear(){


        this.count=0;


        this.mesh.count=0;


        this.mesh.instanceMatrix.needsUpdate=true;


    }


}
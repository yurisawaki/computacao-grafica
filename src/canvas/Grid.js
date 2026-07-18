import * as THREE from "three";

export default class Grid {

    constructor(scene){

        this.scene = scene;

        this.drawGrid();
        this.drawAxis();

    }

    drawGrid(){

        const material = new THREE.LineBasicMaterial({
            color:0xcccccc
        });

        for(let i=-11;i<=11;i++){

            // horizontal
            let points = [
                new THREE.Vector3(-11,i,0),
                new THREE.Vector3(11,i,0)
            ];

            let geometry = new THREE.BufferGeometry().setFromPoints(points);

            this.scene.add(
                new THREE.Line(geometry,material)
            );

            // vertical
            points = [
                new THREE.Vector3(i,-11,0),
                new THREE.Vector3(i,11,0)
            ];

            geometry = new THREE.BufferGeometry().setFromPoints(points);

            this.scene.add(
                new THREE.Line(geometry,material)
            );

        }

    }

    drawAxis(){

        const material = new THREE.LineBasicMaterial({
            color:0x000000
        });

        // eixo X

        let geometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-11,0,0),
            new THREE.Vector3(11,0,0)
        ]);

        this.scene.add(
            new THREE.Line(geometry,material)
        );

        // eixo Y

        geometry = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0,-11,0),
            new THREE.Vector3(0,11,0)
        ]);

        this.scene.add(
            new THREE.Line(geometry,material)
        );

    }

}
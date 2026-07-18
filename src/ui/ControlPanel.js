import GUI from "lil-gui";


export default class ControlPanel {


    constructor(callback){


        this.callback = callback;



        this.params = {


            algorithm:"Bresenham",



            // =====================
            // Bresenham
            // =====================

            x1:-8,
            y1:-5,

            x2:8,
            y2:6,



            // =====================
            // Circulo
            // =====================

            centerX:0,
            centerY:0,

            radius:5,



            // =====================
            // Elipse
            // =====================

            radiusX:6,
            radiusY:3,



            // =====================
            // Bezier
            // =====================

            degree:3,


            p0x:-8,
            p0y:-5,


            p1x:-3,
            p1y:8,


            p2x:4,
            p2y:-5,


            p3x:8,
            p3y:5,



            // =====================
            // Transformações
            // =====================

            translateX:2,
            translateY:2,


            scaleX:1,
            scaleY:1,


            angle:45,



            // Botão

            run:()=>{

                callback(this.params);

            }


        };



        this.gui = new GUI();



        this.create();


    }





    create(){



        // =====================
        // Seleção algoritmo
        // =====================


        this.gui.add(
            this.params,
            "algorithm",
            [
                "Bresenham",
                "Circulo",
                "Elipse",
                "Bezier",
                "Transformacao"
            ]
        )
        .name("Algoritmo");





        // =====================
        // Bresenham
        // =====================


        const linha =
        this.gui.addFolder(
            "Bresenham"
        );



        linha.add(
            this.params,
            "x1",
            -11,
            11,
            1
        );


        linha.add(
            this.params,
            "y1",
            -11,
            11,
            1
        );


        linha.add(
            this.params,
            "x2",
            -11,
            11,
            1
        );


        linha.add(
            this.params,
            "y2",
            -11,
            11,
            1
        );





        // =====================
        // Circulo
        // =====================


        const circulo =
        this.gui.addFolder(
            "Circulo"
        );



        circulo.add(
            this.params,
            "centerX",
            -11,
            11,
            1
        );


        circulo.add(
            this.params,
            "centerY",
            -11,
            11,
            1
        );


        circulo.add(
            this.params,
            "radius",
            1,
            11,
            1
        );






        // =====================
        // Elipse
        // =====================


        const elipse =
        this.gui.addFolder(
            "Elipse"
        );



        elipse.add(
            this.params,
            "centerX",
            -11,
            11,
            1
        );


        elipse.add(
            this.params,
            "centerY",
            -11,
            11,
            1
        );


        elipse.add(
            this.params,
            "radiusX",
            1,
            11,
            1
        );


        elipse.add(
            this.params,
            "radiusY",
            1,
            11,
            1
        );






        // =====================
        // Bezier
        // =====================


        const bezier =
        this.gui.addFolder(
            "Bezier"
        );



        bezier.add(
            this.params,
            "degree",
            {
                "Grau 2":2,
                "Grau 3":3
            }
        );



        [
            "p0x",
            "p0y",
            "p1x",
            "p1y",
            "p2x",
            "p2y",
            "p3x",
            "p3y"

        ].forEach(v=>{


            bezier.add(
                this.params,
                v,
                -11,
                11,
                1
            );


        });








        // =====================
        // Transformações
        // =====================


        const transform =
        this.gui.addFolder(
            "Transformacao"
        );



        transform.add(
            this.params,
            "translateX",
            -11,
            11,
            1
        );



        transform.add(
            this.params,
            "translateY",
            -11,
            11,
            1
        );



        transform.add(
            this.params,
            "scaleX",
            0.1,
            5,
            0.1
        );



        transform.add(
            this.params,
            "scaleY",
            0.1,
            5,
            0.1
        );



        transform.add(
            this.params,
            "angle",
            -180,
            180,
            1
        );






        // =====================
        // Executar
        // =====================


        this.gui.add(
            this.params,
            "run"
        )
        .name("Executar");



    }


}
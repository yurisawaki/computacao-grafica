import bresenham from "./Bresenham";
import circle from "./Circle";
import ellipse from "./Ellipse";
import bezier from "./Bezier";
import transform from "./Transform";


export default class AlgorithmManager {


    execute(params){


        switch(params.algorithm){


            case "Bresenham":

                return bresenham(

                    params.x1,
                    params.y1,
                    params.x2,
                    params.y2

                );


            case "Circulo":

                return circle(

                    params.centerX,
                    params.centerY,
                    params.radius

                );



            case "Elipse":

                return ellipse(

                    params.centerX,
                    params.centerY,
                    params.radiusX,
                    params.radiusY

                );



            case "Bezier":

                return bezier(params);



            case "Transformacao":

                return transform(params);



            default:

                return [];

        }


    }


}
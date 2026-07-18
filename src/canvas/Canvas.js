import Grid from "./Grid";
import PixelRenderer from "./PixelRenderer";


export default class Canvas {


    constructor(scene){

        this.scene = scene;


        this.grid = new Grid(scene);


        this.pixelRenderer =
            new PixelRenderer(scene);

    }



    drawPoints(points){

        points.forEach(point=>{

            this.pixelRenderer.drawPixel(
                point.x,
                point.y
            );

        });

    }



    clear(){

        this.pixelRenderer.clear();

    }


}
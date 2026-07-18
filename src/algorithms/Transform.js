import bresenham from "./Bresenham";


export default function transform(params){


    // Polígono inicial (quadrado de teste)
    const polygon = [

        {x:-3, y:-3},
        {x: 3, y:-3},
        {x: 3, y: 3},
        {x:-3, y: 3}

    ];



    const transformed = [];



    const angle =
        params.angle * Math.PI / 180;



    polygon.forEach(point => {


        let x = point.x;
        let y = point.y;



        // ==========================
        // ESCALA
        // ==========================

        x = x * params.scaleX;
        y = y * params.scaleY;



        // ==========================
        // ROTAÇÃO
        // ==========================

        let xr =
            x * Math.cos(angle)
            -
            y * Math.sin(angle);



        let yr =
            x * Math.sin(angle)
            +
            y * Math.cos(angle);



        // ==========================
        // TRANSLAÇÃO
        // ==========================

        xr += params.translateX;

        yr += params.translateY;



        transformed.push({

            x:Math.round(xr),
            y:Math.round(yr)

        });


    });



    return rasterizePolygon(transformed);


}



// Liga os vértices usando Bresenham

function rasterizePolygon(points){


    let pixels = [];



    for(let i = 0; i < points.length; i++){


        const p1 = points[i];


        const p2 =
            points[
                (i+1) % points.length
            ];



        pixels.push(

            ...bresenham(

                p1.x,
                p1.y,

                p2.x,
                p2.y

            )

        );


    }



    return pixels;


}
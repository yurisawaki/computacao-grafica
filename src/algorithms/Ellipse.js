export default function ellipse(cx, cy, rx, ry) {


    const points = [];


    let x = 0;
    let y = ry;


    const rx2 = rx * rx;
    const ry2 = ry * ry;


    let px = 0;
    let py = 2 * rx2 * y;



    function addPoints(x,y){


        points.push(

            {
                x:cx+x,
                y:cy+y
            },

            {
                x:cx-x,
                y:cy+y
            },

            {
                x:cx+x,
                y:cy-y
            },

            {
                x:cx-x,
                y:cy-y
            }

        );

    }



    // Região 1

    let p1 =
    ry2 -
    (rx2 * ry)
    +
    (0.25 * rx2);



    while(px < py){


        addPoints(x,y);


        x++;

        px += 2 * ry2;


        if(p1 < 0){

            p1 += ry2 + px;

        }
        else{

            y--;

            py -= 2 * rx2;

            p1 += ry2 + px - py;

        }


    }



    // Região 2

    let p2 =
    ry2 *
    (x+0.5) *
    (x+0.5)
    +
    rx2 *
    (y-1) *
    (y-1)
    -
    rx2 *
    ry2;



    while(y>=0){


        addPoints(x,y);


        y--;

        py -= 2*rx2;


        if(p2 > 0){

            p2 += rx2 - py;

        }

        else{

            x++;

            px += 2*ry2;

            p2 += rx2 - py + px;

        }

    }



    return points;

}
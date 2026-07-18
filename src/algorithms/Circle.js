export default function circle(cx, cy, r) {


    const points = [];


    let x = 0;
    let y = r;


    let d = 1 - r;



    function addPoints(x,y){


        points.push(
            {x:cx+x, y:cy+y},
            {x:cx-x, y:cy+y},
            {x:cx+x, y:cy-y},
            {x:cx-x, y:cy-y},

            {x:cx+y, y:cy+x},
            {x:cx-y, y:cy+x},
            {x:cx+y, y:cy-x},
            {x:cx-y, y:cy-x}
        );


    }



    while(x <= y){


        addPoints(x,y);



        if(d < 0){

            d =
            d +
            2*x +
            3;

        }
        else{

            d =
            d +
            2*(x-y)
            +
            5;


            y--;

        }


        x++;


    }



    return points;


}
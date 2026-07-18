import bresenham from "./Bresenham";


export default function bezier(params){


    let curvePoints = [];


    const steps = 100;



    if(params.degree === 2){


        let previous = null;


        for(let i=0;i<=steps;i++){


            let t = i / steps;


            let x =
                Math.pow(1-t,2) * params.p0x
                +
                2*(1-t)*t*params.p1x
                +
                Math.pow(t,2)*params.p2x;



            let y =
                Math.pow(1-t,2) * params.p0y
                +
                2*(1-t)*t*params.p1y
                +
                Math.pow(t,2)*params.p2y;



            let point = {
                x:Math.round(x),
                y:Math.round(y)
            };


            if(previous){

                curvePoints.push(

                    ...bresenham(
                        previous.x,
                        previous.y,
                        point.x,
                        point.y
                    )

                );

            }


            previous = point;


        }


    }



    else{


        let previous = null;



        for(let i=0;i<=steps;i++){


            let t=i/steps;


            let x =

            Math.pow(1-t,3)*params.p0x

            +

            3*Math.pow(1-t,2)*t*params.p1x

            +

            3*(1-t)*Math.pow(t,2)*params.p2x

            +

            Math.pow(t,3)*params.p3x;




            let y =

            Math.pow(1-t,3)*params.p0y

            +

            3*Math.pow(1-t,2)*t*params.p1y

            +

            3*(1-t)*Math.pow(t,2)*params.p2y

            +

            Math.pow(t,3)*params.p3y;



            let point={

                x:Math.round(x),

                y:Math.round(y)

            };



            if(previous){


                curvePoints.push(

                    ...bresenham(

                        previous.x,
                        previous.y,
                        point.x,
                        point.y

                    )

                );

            }


            previous=point;


        }


    }


    return curvePoints;


}
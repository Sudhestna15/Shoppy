
import shoe from '../assets/shoe.avif'
import specs from '../assets/specs.avif'
import watch from '../assets/watch.avif'
import bag from '../assets/bag.avif'
import headset from '../assets/headset.avif'
import shoe11 from '../assets/shoe11.webp'
import shoe12 from '../assets/shoe12.jpg'
import shoe13 from '../assets/shoe13.jpg'
import shoe21 from '../assets/shoe21.jpg'
import shoe22 from '../assets/shoe22.jpg'
import shoe23 from '../assets/shoe23.jpg'


import spec11 from '../assets/spec11.webp'
import spec12 from '../assets/spec12.webp'
import spec13 from '../assets/spec13.webp'
import spec21 from '../assets/spec21.jpg'
import spec22 from '../assets/spec22.jpg'
import spec23 from '../assets/spec23.jpg'

import watch11 from '../assets/watch11.webp'
import watch12 from '../assets/watch12.webp'
import watch13 from '../assets/watch13.webp'

import head1 from '../assets/headset11.webp'
import head2 from '../assets/headset12.webp'
import head3 from '../assets/headset13.jpg'  
import shoe2 from '../assets/shoe2.jpg'
import bag11 from '../assets/bag11.avif'
import bag12 from '../assets/bag12.avif'
import bag13 from '../assets/bag13.avif'


const products = [{
    id: 1,
    variants:{
 var1:{
        id: "1-var-1",
        Img: shoe,
        name: "Classic Red Stylish Sneakers",
        productdescription: "Experience unmatched comfort and style with our Classic Red Stylish Sneakers, perfect for any occasion.",
        cost: "$50",
        subcat: [shoe11, shoe12, shoe13],
    },
    var2: {
        id: "1-var-2",
        Img: shoe2,
        name: "Classic Blue Showy Sneakers",
        productdescription: "Shoes that are comfortable to wear for anyone taking up a new sport.",
        cost: "$40",
        subcat: [shoe21,shoe22,shoe23]

    }}
},



{
    id: 2,
    variants: {
        var1: {
        id:"2-var-1",
        Img: specs,
        name: "Spectacles Version 1.0",
        productdescription: "Elevate your vision with our premium Spectacles, combining cutting-edge design and superior clarity for an unparalleled viewing experience.",
        cost: "$75",
        subcat: [spec11, spec12, spec13]
        },
            var2: {
        id:"2-var-2",
        Img: spec21,
        name: "Spectacles Version 2.0",
        productdescription: "Elevate your vision with our premium Spectacles, made with TR90 (Flexible Light-Weight) special material.",
        cost: "$100",
        subcat: [spec21, spec22, spec23]
    }
    }
  
},

{
    id: 3,
    variants: {
         var1: {
        id:"3-var-1",
        Img: watch,
        name: "Matrix Smart Watch",
        productdescription: "Stay ahead of time with our elegant Watch, featuring a sleek design and precise craftsmanship to complement your style.",
        cost: "$100",
         subcat: [watch11,watch12,watch13]
    }
    }
   
},


{
    id: 4,
    variants: {
        var1: {
            id: "4-var-1",
            Img: bag,
            name: "Addixon Women's  Bag",
            productdescription: "Carry your essentials in style with our versatile Bag, designed for durability and fashion-forward individuals on the go.",
            cost: "$200",
            subcat: []
        },
        var2: {
             id: "4-var-2",
            Img: bag11,
            name: " Hand Bag",
            productdescription: "Carry your essentials in style with our versatile Bag, designed for durability and fashion-forward individuals on the go.",
            cost: "$290",
            subcat: [bag11,bag12,bag13]
        }
    }
},


{
    id: 5,
    variants: {
        var1: {
            id: "4-var-5",
            Img: headset,
            name: "Headset",
            productdescription: "Immerse yourself in superior sound quality with our state-of-the-art Headset, engineered for comfort and exceptional audio performance.",
            cost: "$300",
            subcat: [head1, head2, head3]
        }
    }

}]

export default products;
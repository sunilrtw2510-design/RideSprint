import carSuv from "@/assets/car-suv.jpg";
import carSedan from "@/assets/car-sedan.jpg";
import carLuxury from "@/assets/car-luxury.jpg";
import car1 from "../assets/car1.avif";
import car2 from "../assets/car2.avif";
import car3 from "../assets/car3.webp";
import car4 from "../assets/car5.avif";
import car5 from "../assets/car6.avif";
import bike1 from "@/assets/bike2.jpg";
import bike2 from "@/assets/bike3.png"; 
import bike3 from "@/assets/bike4.jpg"; 
import bikeSport from "@/assets/bike-sport.jpg";
import bikeCruiser from "@/assets/bike-cruiser.jpg";
import bikeAdventure from "@/assets/bike-adventure.jpg";
export const vehicles = [
  {
    id: "1",
    name: "Urban SUV Pro",
    brand: "Toyota",
    type: "car",
    category: "SUV",
    pricePerDay: 680,
    fuel: "Petrol",
    year: 2024,
    image: car1,
    gallery: [car1, car2, car3],
    seats: 5,
    engine: "2.0L Turbo",
    transmission: "Automatic",
    overview: "The Urban SUV Pro delivers best-in-class comfort, safety and technology for your family trips or off-road adventures. Experience a powerful 2.0L turbocharged engine perfectly tuned for smooth highway cruising.",
    available: true,
    rating: 4.8
  },
  {
    id: "2",
    name: "Tata Tiago",
    brand: "Tata",
    type: "car",
    category: "Sport",
    pricePerDay: 960,
    fuel: "Petrol",
    year: 2018,
    image: car4,
    gallery: [car4, car4, car4],
    seats: 5,
    engine: "3.0L V6",
    transmission: "Manual",
    overview: "Tata Tiago NRG [2018-2020] is a 5 seater Hatchback with the last recorded price of Rs. 5.98 - 6.92 Lakh. It is available in 3 variants, 1047 to 1199 cc engine options and 2 transmission options : Manual and Automatic. Other key specifications of the Tiago NRG [2018-2020] include a ground clearance (unladen) of 180 mm. and The Tiago NRG [2018-2020] is available in 3 colours. Tata Tiago NRG [2018-2020] mileage ranges from 23.84 kmpl to 27.28 kmpl.",
    available: true,
    rating: 4.9
  },
  {
    id: "3",
    name: "Tata Tiago",
    brand: "Tata",
    type: "car",
    category: "Luxury",
    pricePerDay: 950,
    fuel: "Petrol",
    year: 2018,
    image: car5,
    gallery: [car5, car5, car5],
    seats: 5,
    engine: "4.0L V8",
    transmission: "Automatic",
    overview: "Explore 1 used Tata Tiago 2018 cars in Howrah, starting from ₹2.68 lakh to suit every budget. Whether you're searching for second hand  Tata Tiago 2018 cars in Howrah with the right balance of performance and value, or browsing for used Tata Tiago 2018 cars in Howrah from your preferred top brands, there’s something to match every requirement.",
    available: true,
    rating: 5
  },
  {
    id: "4",
    name: "Hero Glamour",
    brand: "Hero",
    type: "bike",
    category: "Sport",
    pricePerDay: 350,
    fuel: "Petrol",
    year: 2019,
    image: bike1,
    gallery: [bike1, bike1, bike1],
    seats: 2,
    engine: "600cc Inline-4",
    transmission: "6-Speed",
    overview: "A two-wheeler major's mid-sized commuter fighter, the Hero MotoCorp Glamour follows the same principle as the 100cc commuter bikes, but comes with a host of added features and contemporary styling. Capturing your attention, this bike not only excels in performance but also comes with astounding styling enhancement such as a large headlight cowl including a front cover for the instrument console, body color rear view mirrors, multi color body graphics and a two-tone front mudguard. Powered by a 125cc unit, it is offered in two variants disc brake and drum brake. An average mileage of 70 kmph, this bike has decent on the road performance. Competing with the performance of any imported bike, glamour is simply magnetic",
    available: true,
    rating: 4.7
  },
  {
    id: "5",
    name: "Honda CB Shine",
    brand: "Honda ",
    type: "bike",
    category: "bike",
    pricePerDay: 399 ,
    fuel: "Petrol",
    year: 2018 ,
    image: bike2,
    gallery: [bike2, bike2, bike2],
    seats: 2,
    engine: "1200cc V-Twin",
    transmission: "6-Speed",
    overview: "Honda has launched the 2018 CB Shine in the Indian market with a price tag of Rs. 62,032 (ex-showroom, New Delhi). The bike comes with sportier and more stylish appearance compared to the previous model. The bike gets a new and more aggressive looking fuel tank, new tank shrouds, a fresh instrument cluster with a service due indicator and a clock. It also features sportier body graphics.",
    available: true,
    rating: 4.6
  },
  {
    id: "6",
    name: "Mahindra Centura",
    brand: "Mahindra",
    type: "bike",
    category: "Adventure",
    pricePerDay: 299,
    fuel: "Petrol",
    year: 2017,
    image: bike3,
    gallery: [bike3, bike3, bike3],
    seats: 2,
    engine: "800cc Parallel Twin",
    transmission: "6-Speed",
    overview: "As per ARAI, the mileage of Q8 is 0 kmpl. Real mileage of the vehicle varies depending upon the driving habits. City and highway mileage figures also vary depending upon the road conditions.",
    available: true,
    rating: 4.8
  }
];

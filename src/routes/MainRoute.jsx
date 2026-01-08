import App from "../App";
import BuyBike from "../pages/BuyBike/BuyBike";
import BuyCar from "../pages/BuyCar/BuyCar";
import CarBookingTest from "../pages/BuyCar/CarBookingTest";
import CarViewDetails from "../pages/BuyCar/CarViewDetails";
import Homepages from "../pages/Homepage/Homepages";
import SellVehicle from "../pages/SellVehicle/SellVehicle";

const MainRoutes = [
    {
        path:'/',
        element:<App/>,
        children:[
            {
                index:true,
                element:<Homepages/>
            },
            {
                path:'/home',
                element:<Homepages/>
            },
            {
                path:'/buycar',
                element:<BuyCar/>,
                   
            },
            {
                path:'/buycar/view-cardetails',
                element:<CarViewDetails/>
            },
            {
                path:'/buycar/book-test-drive',
                element:<CarBookingTest/>
            },
            {
                path:'/buybike',
                element:<BuyBike/>
            },
            {
                path:'/sellvehicle',
                element:<SellVehicle/>
            }



        ]
    }
]

export default MainRoutes;
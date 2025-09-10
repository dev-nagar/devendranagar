import Layout from '@/components/layout/Layout'
import Head from 'next/head'
import { react, useState } from 'react'
import Image from 'next/image'
import { FaPlus } from "react-icons/fa6";
import { IoIosLock } from "react-icons/io";

const LoyaltySubCard = () => {
  const { loyalty, loading, error } = useSelector(state => state.loyalty);
  console.log("44444444444444444rrr", loyalty);
  useEffect(() => {
    dispatch(fetchLoyaltyCard());
  }, [dispatch]);

  const data = {
    title: "Burger Night",
    qrImage: {
      src: "/images/LoyaltyQR.png",
      height: 174,
      width: 174
    },

    progressBar: {
      points: 60,
      sliderRange: {
        min: 50,
        max: 125
      },
      labels: ["50", "75", "100", "125"]
    },
    items: [
      {
        id: 1,
        title: "Coca Cola",
        image: "/images/cola.png",
        points: 25,
        sliderRange: { min: 25, max: 125 }
      },
      {
        id: 2,
        title: "Burger",
        image: "/images/shake.jpeg",
        points: 50,
        sliderRange: { min: 25, max: 125 }
      },

      {
        id: 3,
        title: "Fries",
        image: "/images/iceTea.png",
        points: 30,
        sliderRange: { min: 25, max: 125 }
      },
      {
        id: 4,
        title: "Pizza",
        image: "/images/coccake.png",
        points: 60,
        sliderRange: { min: 25, max: 125 }
      },
      {
        id: 5,
        title: "Ice Cream",
        image: "/images/burger2.png",
        points: 20,
        sliderRange: { min: 25, max: 125 }
      },
      {
        id: 6,
        title: "Soft Drink",
        image: "/images/burger1.png",
        points: 15,
        sliderRange: { min: 25, max: 125 }
      }
    ]

  };

  const [iconStates, setIconStates] = useState(data.items.map(() => false));


  const [progressValue, setProgressValue] = useState(data.progressBar.points);

  const [sliderValues, setSliderValues] = useState(
    data.items.reduce((acc, item) => {
      acc[item.id] = item.points; // Initialize each slider with its points
      return acc;
    }, {})
  );

  const handleProgressBarChange = (e) => {
    setProgressValue(e.target.value);
  };

  // Handle individual item slider change
  const handleSliderChange = (e, itemId) => {
    setSliderValues({
      ...sliderValues,
      [itemId]: e.target.value
    });
  };

  // Calculate percentage for progress bar background color
  const progressPercentage = ((progressValue - data.progressBar.sliderRange.min) / (data.progressBar.sliderRange.max - data.progressBar.sliderRange.min)) * 100;

  //function for displaying selected icon

  const handleIconClick = (index) => {
    setIconStates((prevState) => {
      const newState = [...prevState];
      newState[index] = !newState[index]; //Toggle the state for the clicked item
      return newState;
    });
  };



  return (
    <>
      <Head />
      <Layout>

        <div className='mainContainer' >
          <div className='mainHeadingg'>Loyalty Card</div>

          <div className='styleQRContent' >
            <h5 className='styleeHeadiing'>{data.title}</h5>
            <div className="styleQRCont">
              <Image
                src={data.qrImage}
                height={150}
                width={160}
              />
              <p className='stylQRPAra'>XUIO-8SQ9</p>
            </div>

            {/* //Progress bar */}
            <div className="">
              <div className='barrrCont'>
                <h4 className='Stylebpoint'>{progressValue} Points </h4>
                <input
                  className="LoyalBar bg-teal"
                  type="range"
                  min={data.progressBar.sliderRange.min}
                  max={data.progressBar.sliderRange.max}
                  value={progressValue}
                  onChange={handleProgressBarChange}
                  style={{
                    background: `linear-gradient(to right, #00C29B ${progressPercentage}%, #D9D9D9  ${progressPercentage}%)` // Dynamic background based on value
                  }}
                />
              </div>
              <div style={{ fontSize: "14px" }} className="rangebox">
                <span className="">50</span>
                <span className="">75</span>
                <span className="">100</span>
                <span className="">125</span>
              </div>
            </div>

            <div className='cardconttt'>


              {data.items.map((item, index) => {

                const isLocked = iconStates[index];
                return (

                  <div

                    key={item.id}


                    className={`Cardboxx ${isLocked ? 'blurred' : ''}`} >

                    <div className='imageeConnt' >
                      <Image
                        className='StyleLoyalimg'
                        src={item.image}
                        height={84}
                        width={132}
                      />
                    </div>


                    <div className='ContenttBoxx' >
                      <div className='Foodconnt'>
                        <h5 className='Stylecoca'>{item.title}</h5>
                        <h4 className='stylecocaPoints' >{item.points} Points</h4>
                      </div>

                      <div onClick={() => handleIconClick(index)} className={`iconnContt ${isLocked ? 'dig' : ''}`}>
                        {/* Conditional rendering based on the lock state for this card */}
                        {isLocked ? (
                          <IoIosLock className="stylePluss" />
                        ) : (
                          <FaPlus className="stylePluss" />
                        )}
                      </div>
                    </div>

                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </Layout>




    </>

  )
}

export default LoyaltySubCard
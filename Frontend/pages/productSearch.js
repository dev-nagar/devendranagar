import { useState } from "react";
import {
  FaSearch,
  FaVideo,
  FaImage,
  FaBox,
  FaConciergeBell,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { useRouter } from "next/router";

import { searchProductRequest } from "../store/searchProducts/action";
import { useDispatch, useSelector } from "react-redux";

const productSearch = () => {
  // export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const { data, loading, error } = useSelector((state) => state.productSearch || {});


  const dispatch = useDispatch();
  const [inputsearch, setInputSearch] = useState("");
  // const [searchContent, setSearchContent] = useState("");
  const [contentType, setContentType] = useState("");

  const [isClickedApply, setIsClickedApply] = useState(false);

  const handleInputSearch = (evt) => {
    setInputSearch(evt.target.value);
  }


  const handleClick = () => {
    const payload = {
      input_search: inputsearch,
      content_type: contentType,
      category: 1,
      subcategories: [1, 2, 3],
      latitude: 43.7102,
      longitude: 7.2620,
    };
    //  router.push(`/restaurantMap`)
 
    dispatch(searchProductRequest(payload));

    
    setInputSearch("");
    setContentType("");
    setIsClickedApply(false);

  //  router.push(`/restaurantMap`)
  }

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/foods.css" />
      </Head>
      <Layout>
        <div className="flex pt-100 pl-50">

          <div className="flex-1 product-search-container">

            {/* Main Content */}
            <div className="p-6">

              {/* Filter Section */}
              <div className="bg-white shadow-md p-6 mt-6 rounded-lg">
                {/* What Section */}
                <div className="borderproductsearch">
                  <label className="block text-gray-600">What</label>
                  <br />
                  <input
                    type="text"
                    className="w-full p-2 rounded-lg product-search-input"
                    placeholder="MilkShake, Kebab, hairdresser, Spa..."
                    onChange={handleInputSearch}
                    value={inputsearch}
                  />
                  <div className="flex space-x-2 mt-2 column-gap-3">
                    <button
                      className={`product-search-btn mr-20 ${contentType === 'video' ? 'active-tab' : ''}`}
                      onClick={() => setContentType('video')}
                    >
                      <FaVideo className="mr-10" /> Video
                    </button>
                    <button
                      className={`product-search-btn mr-20 ${contentType === 'image' ? 'active-tab' : ''}`}
                      onClick={() => setContentType('image')}
                    >
                      <FaImage className="mr-10" /> Images
                    </button>
                    <button
                      className={`product-search-btn mr-20 ${contentType === 'product' ? 'active-tab' : ''}`}
                      onClick={() => setContentType('product')}
                    >
                      <FaBox className="mr-10" /> Product
                    </button>
                    <button
                      className={`product-search-btn ${contentType === 'service' ? 'active-tab' : ''}`}
                      onClick={() => setContentType('service')}
                    >
                      <FaConciergeBell className="mr-10" /> Service
                    </button>
                  </div>
                </div>

                {/* Where Section */}
                <div className="mt-4 borderproductsearch">
                  <label className="block text-gray-600">Where</label>
                  <div className="flex items-center border p-2 rounded-lg">
                    <FaMapMarkerAlt className="text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      className="bg-transparent outline-none flex-1 product-search-input"
                      placeholder="Around me"
                    />
                  </div>
                </div>

                {/* When Section */}
                <div className="mt-4 borderproductsearch">
                  <label className="block text-gray-600">When</label>
                  <div className="flex items-center border p-2 rounded-lg">
                    <FaCalendarAlt className="text-gray-500 mr-2" />
                    <input
                      type="date"
                      className="bg-transparent outline-none flex-1 product-search-input"
                    />
                  </div>
                </div>

                {/* Apply Button */}
                <div
                  className="mt-20"
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <button className="product-search-apply"
                    onClick={handleClick}
                    onMouseEnter={() => setIsClickedApply(true)}
                    onMouseLeave={() => setIsClickedApply(false)}
                    style={{ backgroundColor: isClickedApply ? "green" : "", color: isClickedApply ? "white" : "" }}
                  >Apply</button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </Layout>
      <style jsx>{`
        .active-tab {
          background-color: green;
          color: white;
        }
      `}</style>
    </>
  );
};

export default productSearch;

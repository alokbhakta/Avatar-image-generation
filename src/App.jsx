import React, { useEffect, useState } from 'react'
import 'remixicon/fonts/remixicon.css'
import 'animate.css';
import { toast, ToastContainer } from 'react-toastify';

const urlData = [
  {
    label:"Illustration",
    value: "illustration",
    url: "https://api.dicebear.com/7.x/avataaars/svg?seed="
  },
  {
    label:"Cartoon",
    value: "cartoon",
    url: "https://api.dicebear.com/7.x/adventurer/svg?seed="
  },
  {
    label:"Sketchy",
    value: "sketchy",
    url: "https://api.dicebear.com/7.x/croodles/svg?seed="
  },
  {
    label:"Robots",
    value: "robots",
    url: "https://api.dicebear.com/7.x/bottts/svg?seed="
  },
  {
    label:"Art",
    value: "art",
    url: "https://api.dicebear.com/7.x/pixel-art/svg?seed="
  },
  {
    label:"Male",
    value: "male",
    url: "https://randomuser.me/api/portraits/men/"
  },
  {
    label:"Female",
    value: "female",
    url: "https://randomuser.me/api/portraits/women/"
  },
  
]

function App() {
  const [src, setSrc] = useState('');
  const [type, settype] = useState('male');

  const generateUrl = ()=>{
    const obj = urlData.find((item)=>item.value === type);
    const url = obj.url;
    if(type === 'male' || type === 'female'){
      let num = Math.floor(Math.random()*99)+1;
      const imageUrl = `${obj.url}${num}.jpg`;
      setSrc(imageUrl);
    }
    else{
      const uniqueValue = Date.now();
      const imageUrl = `${url}${uniqueValue}`;
      setSrc(imageUrl);
    }
    
  }

  const onOptionChange = (e)=>{
    const value = e.target.value;
    settype(value);
    generateUrl();
  }

  const copyUrl = ()=>{
    navigator.clipboard.writeText(src);
    toast.success("Copied successfully !",{autoClose: 1500});
  }

  const download = (url)=>{
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.download = `${Date.now()}.jpg`;
    a.click();
    a.remove();
  }

  useEffect(()=>{
    generateUrl();
  },[type])



  return (
   <div className="animate__animated animate__fadeIn min-h-screen w-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center p-4">
  <div className="animate__animated animate__zoomInDown w-full max-w-3xl xs:p-2 xs:gap-2 h-auto rounded-3xl bg-gradient-to-tr from-purple-500 to-pink-500 shadow-2xl flex flex-col justify-start items-center sm:gap-6 sm:p-6">
    
    {/* Title */}
    <h1 className="font-bold text-3xl text-white text-center">Generate Your Profile Picture</h1>
    
    {/* Image Preview */}
    <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-lg">
      <img
        className="w-full h-full object-cover"
        src={src || "./Profile Photo.jpg"}
        alt="ProfilePhoto"
      />
    </div>

    {/* Subtitle */}
    <div className="text-center space-y-1">
      <h2 className="text-2xl font-bold text-white">Avatar Generator</h2>
      <p className="text-sm text-white/80">Generate unlimited avatars for your website</p>
    </div>

    {/* Dropdown + URL */}
    <div className="w-full flex flex-col gap-3 items-center">
      <select
        onChange={onOptionChange}
        value={type}
        className="w-[90%] sm:w-[70%] border rounded-lg p-2 bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        {urlData.map((item, index) => (
          <option key={index} value={item.value}>{item.label}</option>
        ))}
      </select>
      <div className="w-[90%] sm:w-[70%] border p-3 rounded-lg bg-white/70 text-sm break-words whitespace-normal font-medium">
        <p>{src}</p>
      </div>
    </div>

    {/* Buttons */}
    <div className="w-full flex flex-col sm:flex-row gap-3 justify-between sm:justify-around mt-4">
      <button
        onClick={generateUrl}
        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-medium shadow-md hover:scale-95 transition-transform"
      >
        <i className="ri-arrow-right-up-line"></i> Change
      </button>
      <button
        onClick={() => download(src)}
        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-gradient-to-r from-green-500 to-cyan-500 text-white font-medium shadow-md hover:scale-95 transition-transform"
      >
        <i className="ri-download-line"></i> Download
      </button>
      <button
        onClick={copyUrl}
        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-medium shadow-md hover:scale-95 transition-transform"
      >
        <i className="ri-file-copy-line"></i> Copy
      </button>
    </div>
  </div>
  <ToastContainer />
</div>
  )
}

export default App

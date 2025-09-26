 import { useEffect } from "react";
import { langData } from "../utils/costomhook";
import { useDispatch, useSelector } from "react-redux";
import { addLanguage, addSearch } from "../utils/TogglateSlice";

const Language = () => {
  const dispatch = useDispatch();
  const storeLang = useSelector((store) => store.toggel?.langs);

  // Dispatch only once when component mounts
  useEffect(() => {
    dispatch(addLanguage(langData)); // ✅ only pass one payload
  }, [dispatch]);

  const searchHandel = (e) => {
    const value = e.target.value;
    dispatch(addSearch(value));   // ✅ correct payload
  };

  return (
    <div className="ml-80 px-96 absolute flex items-center">
      <h2 className="text-lg mx-96 font-bold text-white">Lang</h2>
      <select className="w-22 px-2 relative -ml-[380px] z-10 focus:outline-none" onChange={searchHandel}>
        {storeLang && Object.values(storeLang).map((item, index) => (
          <option key={index} value={item.search}>
            {item.language}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Language;

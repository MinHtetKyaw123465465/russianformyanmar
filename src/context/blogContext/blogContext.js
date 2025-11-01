import React, { createContext, useState, useEffect } from "react";
import * as firebase from "firebase";

export const BlogContext = createContext();

export const BlogContextProvider = ({ children }) => {
  const [labels, setLabels] = useState([]);

  const initialLoadLabels = () => {
    const fetchWords = firebase.database().ref("blogLabels");
    fetchWords.on("value", (res) => {
      const data = res.val();
      setLabels(data);
    });
  };
  useEffect(() => {
    initialLoadLabels();
  }, []);

  return (
    <BlogContext.Provider value={{ labels }}>{children}</BlogContext.Provider>
  );
};

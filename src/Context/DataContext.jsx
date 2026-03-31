import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'
export const DataContextApi = createContext()
const DataContext = ({ children }) => {
  const [Products, setProducts] = useState([])


  useEffect(() => {
    GetData()
  }, [])
  const GetData = async () => {
    const response = await axios.get('https://dummyjson.com/products')

    setProducts(response.data.products)
  }
  return (
    <DataContextApi.Provider value={[Products]}>
      {children}
    </DataContextApi.Provider>
  )
}

export default DataContext

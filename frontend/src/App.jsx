import React,{ lazy,Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Loader from './components/Loader'
import NotFound from './components/NotFound'
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Home = lazy(() => import('./pages/Home'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Products = lazy(() => import('./pages/Products'))
const Category = lazy(() => import('./pages/Category'))
const Tag = lazy(() => import('./pages/Tag'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const Help = lazy(() => import('./pages/Help'))
const Shipping = lazy(() => import('./pages/Shipping'))
const Tracking = lazy(() => import('./pages/Tracking'))
const GiftCards = lazy(() => import('./pages/GiftCards'))
const Profile = lazy(() => import('./pages/Profile'))
const Orders = lazy(() => import('./pages/Orders'))
const Register = lazy(() => import('./pages/Register'))

const name = "Harshada"

const App = () => {
  return (
    <div>
     <Suspense fallback={<Loader/>}>
       <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home name={name}/>}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/category/:slug' element={<Category />}></Route>
        <Route path='/tag/:slug' element={<Tag />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/product/:id' element={<ProductDetails />}></Route>
        <Route path='/privacy' element={<Privacy />}></Route>
        <Route path='/terms' element={<Terms />}></Route>
        <Route path='/help' element={<Help />}></Route>
        <Route path='/shipping' element={<Shipping />}></Route>
        <Route path='/tracking' element={<Tracking />}></Route>
        <Route path='/gift-cards' element={<GiftCards />}></Route>
        <Route path='/profile' element={<Profile />}></Route>
        <Route path='/orders' element={<Orders />}></Route>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/*' element={<NotFound/>}></Route>
      </Routes>
      <Footer />
      </BrowserRouter>
     </Suspense>
    </div>
  )
}

export default App

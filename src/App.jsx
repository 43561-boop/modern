import { useState } from 'react'
import './App.css'
import cartao from './assets/cartao.webp'


export default function App() {

  return (
    <>
    <main>
       <h1>Seus cartões</h1>
      <section>
        <h2>você tem 3 cartões ativados </h2>
        <img src={cartao} alt="" />
      </section>
    </main>
    </>
  )
}


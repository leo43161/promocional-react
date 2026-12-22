import Carousel from '@/components/common/Carousel';
import ResponsiveVideo from '@/components/common/ResponsiveVideo';
import BlogHome from '@/components/main/BlogHome';
import Entumesa from '@/components/main/Entumesa';
import EventosHome from '@/components/main/EventosHome';
import EventosHomeSmall from '@/components/main/EventosHomeSmall';
import Imperdible from '@/components/main/Imperdible';
import Itinerarios from '@/components/main/itinerarios';
import Planifica from '@/components/main/planifica';
import Rutas from '@/components/main/Rutas';
import axios from 'axios';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router'; // Importar useRouter
import Button from '../components/common/Button';
import ContadorFit from '@/components/main/ContadorFit';
import BuscadorIAHome from '@/components/main/BuscadorIAHome';
import { Download, MousePointerClick } from 'lucide-react';
import CarouselImages from '@/components/CarouselImage';
import SectionNewsHome from '@/components/SectionNewsHome';

// Objeto para manejar los textos en diferentes idiomas #
const content = {
  es: {
    unmissable: "IMPERDIBLES",
    featuredEvents: "EVENTOS DESTACADOS",
    learnMore: "Conocé más aqui"
  },
  en: {
    unmissable: "UNMISSABLE",
    featuredEvents: "FEATURED EVENTS",
    learnMore: "Learn more here"
  }
};

export default function Index() {
  const router = useRouter();
  const { lang } = router.query;
  const isEnglish = lang === 'EN';
  const fetchData = () => {
    console.log(`https://www.tucumanturismo.gob.ar/env/consultar-datos.php`);

    /* try {
      // Usas una ruta relativa. En producción buscará en midominio.com/api/consultar-datos.php
      const res = await fetch(`${process.env.URL_LOCAL_SERVER}/env/consultar-datos.php`);
      const data = await res.json();
      console.log(`${process.env.URL_LOCAL_SERVER}/env/consultar-datos.php`);
    } catch (error) {
      console.error("Error al obtener datos seguros", error);
    } */
  };
  console.log("API URL from config:", fetchData());
  // Seleccionar el contenido según el idioma
  const currentContent = isEnglish ? content.en : content.es;

  // Generar el enlace para la página de eventos
  const eventsLink = isEnglish ? `${process.env.URL_LOCAL || ''}/eventos?lang=EN` : `${process.env.URL_LOCAL || ''}/eventos`;

  return (
    <div>
      <div className='mb-0'>
        {/* <a href="https://www.tucumanturismo.gob.ar/files/Actividades-Invierno-2025-TucumanTieneTodo.pdf" target="_blank" rel="noopener noreferrer" className='hidden'>
          <ResponsiveVideo
            desktopSrc="video/Verano_Tucuman_Tiene_Todo.mp4"
            mobileSrc="video/Verano_Tucuman_Tiene_Todo_M.mp4"
          />
        </a> */}
        <div className='relative'>
          {/* <a href="https://www.tucumanturismo.gob.ar/short/actverano2026" target="_blank" rel="noopener noreferrer">
            <ResponsiveVideo
              desktopSrc="video/Verano_Tucuman_Tiene_Todo.mp4"
              mobileSrc="video/Verano_Tucuman_Tiene_Todo_M.mp4"
            />
          </a>*/}
          
          {/* <a href="https://www.tucumanturismo.gob.ar/short/calinvierno" target="_blank" rel="noopener noreferrer" className='group'> */}
            <div className='relative'>
          <ResponsiveVideo
            desktopSrc="video/Verano_Tucuman_Tiene_Todo.mp4"
            mobileSrc="video/Verano_Tucuman_Tiene_Todo_M.mp4"
          />

          <a
            href="https://www.tucumanturismo.gob.ar/public/pdf/Verano-2027-Tucuman.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="group absolute bottom-4 left-1/2 -translate-x-1/2 md:left-4 md:translate-x-0 z-10 bg-secondary hover:bg-primary transition-colors duration-300 px-4 py-2 md:text-xl text-sm text-white font-bold flex items-center gap-2 whitespace-nowrap shadow-lg rounded"
          >
            <Download size={20} />
            <span>
              {isEnglish
                ? 'Download the summer calendar here'
                : 'Descargá aquí el calendario de verano'}
            </span>
          </a>
        </div>
            {/* <div className='absolute md:bottom-4 bottom-4 md:left-4 left-2 translate-x-1/2 md:translate-x-0 bg-secondary group-hover:bg-primary animate-nudge group-hover:animate-none transition-colors duration-300 px-4 py-2 md:text-xl text-sm text-white font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap shadow-lg'>
              <Download size={20} />
              <span>{isEnglish ? 'Winter Activities Calendar' : 'Calendario de Actividades de Invierno'} </span>
            </div> */}
          {/* </a> */}

          {/* <div className='md:bottom-4 md:right-4 md:absolute md:w-6/12 flex justify-end w-full'>
            <ContadorFit></ContadorFit>
          </div> */}
        </div>
      </div>
      {/* Aqui, quiero agregar un carousel de imagenes responsive, con imagen en mobile y desktop, haz un componente que me permita cargar un array de objetos con las imagenes y los links, que tenga un recorrido automatico hacia la derecha, con una duracion de 5 segundos, configurable. */}
      <div className='mt-0 mb-0'>
       {/* <CarouselImages
        slides={[
            {
              desktop: `${process.env.URL_LOCAL_SERVER}${process.env.URL_LOCAL}/images/banners/tafi-banner.jpeg`,
              mobile: `${process.env.URL_LOCAL_SERVER}${process.env.URL_LOCAL}/images/banners/tafi-banner-m.jpeg`,
              alt: "Tafi del Valle",
              href: "https://www.tucumanturismo.gob.ar/articulos/articulo/721/tafi-del-valle",
              target: "_blank",
              rel: "noopener noreferrer"
            },
             {
              desktop: `${process.env.URL_LOCAL_SERVER}${process.env.URL_LOCAL}/images/banners/mes-turismo.jpg`,
              mobile: `${process.env.URL_LOCAL_SERVER}${process.env.URL_LOCAL}/images/banners/mes-turismo-mobile.jpg`,
              alt: "Mes del Turismo", 
              href: "https://www.tucumanturismo.gob.ar/listas/calendario",
              target: "_blank",
              rel: "noopener noreferrer"
            } 
          ]}
         interval={4000}
        /> */}
      </div>
      {/* <div>
        <EventosHomeSmall />
      </div> */}
      {/* <div>
        <BuscadorIAHome />
      </div> */}
      <div className='mb-0'>
        <Itinerarios />
      </div>
      <div className='mb-10'>
        {/* <div>
          <a href="https://www.tucumanturismo.gob.ar/files/AGENDA DE ACTIVIDADES mes del turismo.pdf" target="_blank">
            <img src={process.env.URL_IMG_LOCAL + "/images/banners/banner-mes-del-turismo-1900-x-450.jpg"} alt="Banner de Invierno" />
          </a>
        </div> */}
        <div>
          <a href="https://www.tucumanturismo.gob.ar/articulos/articulo/819/promociones" target="_blank" rel="noopener noreferrer">
            <ResponsiveVideo
              desktopSrc="video/Copa_Banner_1900_X_450.mp4"
            />
          </a>
        </div>

        {/* <div>
          <a href="https://www.tucumanturismo.gob.ar/articulos/articulo/969/juegos-argentinos-en-altura-vientos-calchaquies-2025" target="_blank" rel="noopener noreferrer">
            <ResponsiveVideo
              desktopSrc="video/Calchaqui_Banner.mp4"
            />
          </a>
        </div> */}
      </div>
      <div>
        <div className='md:w-11/13 w-11/13 mx-auto'>
          <div className='relative flex md:justify-center justify-between items-center'>
            <h1 className="md:text-5xl text-4xl mb-7 text-gray-500/70">{currentContent.featuredEvents}</h1>
            <div className='md:absolute right-0 mb-7 md:pe-7'>
              <a href={eventsLink}>
                <Button className='shadow-lg' size='sm'>
                  {currentContent.learnMore}
                </Button>
              </a>
            </div>
          </div>
        </div>
        <EventosHome />
      </div>
      <div className='mt-22 mb-10'>
        <a href="https://www.tucumanturismo.gob.ar/articulos/articulo/1165/queso-y-vino-sabores-con-altura" target="_blank" rel="noopener noreferrer">
          <img src={`${process.env.URL_LOCAL_SERVER}${process.env.URL_LOCAL}/images/banners/quesoyvino.jpg`} className='w-full hidden md:block' alt="Banner QuesoyVino" />
          <img src={`${process.env.URL_LOCAL_SERVER}${process.env.URL_LOCAL}/images/banners/quesoyvino-m.jpg`} className='w-full md:hidden' alt="Banner QuesoyVino" />
        </a>
      </div>
      {/* <div className='mb-20'>
        <Entumesa />
      </div> */}
      <div className='mb-10'>
        <BlogHome />
      </div>
      <div className='mb-10'>
        <Rutas />
      </div>
      <SectionNewsHome />
      <div className='mb-20'>
        <a target='_blank' href='https://entradas.teatromercedessosa.com.ar/' rel="noopener noreferrer">
          <img src={`${process.env.URL_LOCAL_SERVER}${process.env.URL_LOCAL}/images/banners/TeatroMercedesSosa-desktop.jpg`} className='w-full' alt="Banner Teatro Mercedes Sosa" />
        </a>
      </div>
      {/* <div className='md:w-11/13 lg:w-10/13 w-full mx-auto mb-20'>
        <h1 className="text-5xl mb-12 text-center te+xt-gray-500/70">{currentContent.unmissable}</h1>
        <Imperdible />
      </div> */}
    </div>
  )
}

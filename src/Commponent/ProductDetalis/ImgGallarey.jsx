import React from 'react'
import "react-image-gallery/styles/css/image-gallery.css"
import ImageGallery from "react-image-gallery"
import { ButtonRight } from './ButtonRight'
import { ButtonLeft } from './ButtonLeft'
export const ImgGallarey = ({ images }) => {
  // لو الصور جاية كمجرد روابط فقط (strings)، نحولها للصيغة المناسبة:
  const galleryImages = (images || []).filter((url) => url).map((url) => ({
    original: url,
    thumbnail: url,
  }))
  return (
    <div className='ImgGallarey'>
          <ImageGallery items={galleryImages}
        showFullscreenButton={false}
        defaultImage ={"https://picsum.photos/id/1018/1000/600/"}
        showPlayButton={false}
       showThumbnails={false}
     renderRightNav={ButtonRight}
     renderLeftNav={ButtonLeft}
        />
    </div>
  )
}

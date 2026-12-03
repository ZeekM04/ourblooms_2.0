

function GalleryCard({ image, name, price }) {
  return (
    <div className="gallery-card">
      <div className="gallery-card-info">
        <h2 className="caption2">{name}</h2>
        <p className="heading4">{price}</p>
      </div>


      <img src={image} alt={name} />
    </div>
  )
}


export default GalleryCard




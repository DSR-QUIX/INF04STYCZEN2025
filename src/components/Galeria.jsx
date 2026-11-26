import 'bootstrap/dist/css/bootstrap.css'
import dane from "../objects/dane.jsx";
import {useState} from "react";


const Galeria = () => {

    const [images, setImages] = useState(dane);

    const [categories, setCategories] = useState({
        flowers:true,
        animals:true,
        cars:true,
    });

    const changeImage = (categoryName) => {
        setCategories(x=> ({
            ...x,
            [categoryName]:!x[categoryName]
        }))
    }

    const filterImage = images.filter(image=>{
      if (image.category=== 1 && categories.flowers)return true;
      if (image.category=== 2 && categories.animals)return true;
      if (image.category=== 3 && categories.cars)return true;
      return false;
    })

    const dowload = (imageID)=>{
        setImages(x=>
            x.map(image=> image.id === imageID ? {...image, downloads:image.downloads + 1} : image));
    }




    return (
        <>
            <div>
                <h1>Kategorie zdjęć</h1>
                <div style={{display: 'flex', flexDirection: 'row', gap: '10px'}}>
                    <div className={"form-check form-switch"}>
                        <input className={"form-check-input"} type="checkbox" id={"switchFirst"} defaultChecked={true} checked={categories.flowers} onChange={() => {changeImage("flowers")}}/>
                        <label className={"form-check-label"} htmlFor="switchFirst">Kwiaty</label>
                    </div>
                    <div className={"form-check form-switch"}>
                        <input className={"form-check-input"} type="checkbox" id={"switchSecond"} defaultChecked={true} checked={categories.animals} onChange={() => {changeImage("animals")}}/>
                        <label className={"form-check-label"} htmlFor={"switchSecond"}>Zwierzęta</label>
                    </div>
                    <div className={"form-check form-switch"}>
                        <input className={"form-check-input"} type="checkbox" id={"switchThird"} defaultChecked={true} checked={categories.cars} onChange={() => {changeImage("cars")}}/>
                        <label className={"form-check-label"} htmlFor={"switchThird"}>Samochody</label>
                    </div>
                </div>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr', gap: '10px', width: 'fit-content' }}>
                    {filterImage.map(image=>(
                        <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                            <img style={{margin: '5px', borderRadius: '5px'}} src={`/assets/${image.filename}`} alt={`${image.alt}`}/>
                            <h4>Pobrań: {`${image.downloads}`}</h4>
                            <button style={{width: 'fit-content'}} type={"button"} className={"btn btn-success"} onClick={() => {
                                dowload(image.id)
                            }}>Pobierz</button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
export default Galeria
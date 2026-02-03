import {React,useState} from 'react'
import Content from './Content';

export const Selection = () => {
    const [selectedValue, setSelectedValue] = useState('');

  const handleSelectChange = (event) => {
    const category=event.target.value
    setSelectedValue(category);
  };
    return (
        <div>
            <select className="form-select" onChange={handleSelectChange}>
            <option selected>Pick Genres for Recommendations!</option>
                <option value="love">Love</option>
                <option value="crime">Crime</option>
                <option value="fiction">Fiction</option>
                <option value="science">Science</option>
                <option value="fantasy">Fantasy</option>
                <option value="thriller">Thriller</option>
            </select>
            <Content category={selectedValue}/>


        </div>
    )
}
export default Selection
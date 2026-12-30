import Create from "./Create";
import ReadUpdateDelete from "./ReadUpdateDelete";
import axios from "axios";
import {ToastContainer, toast} from "react-toastify";
import {useState, useEffect} from "react";

function Home()
{
	const [info, setInfo] = useState([]);

	const gm = () => {
		let url = "https://be-movie-app-30dec2026.onrender.com/gm";
		axios.get(url)
		.then(res => {
			setInfo(res.data);
		})
		.catch(err => {
			toast.error("get issue " + err);
		});
	}

	useEffect( () => {
		gm();
	}, []);

	return(
		<>
			<h1> Movie Bucket List </h1>
			<ToastContainer/>
			<div className="fc">
				<Create onAdd = { gm } />
			</div>
			<br/>
			<div className="fc">
			<ReadUpdateDelete	info={ info }	onUpdate = { gm }	onDelete = { gm } />
			</div>
		</>
	);
}

export default Home;
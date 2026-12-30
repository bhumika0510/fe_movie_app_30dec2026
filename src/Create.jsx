import { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

function Create(props)
{
	const rName = useRef();
	const rYear = useRef();

	const [name, setName] = useState("");
	const [year, setYear] = useState("");

	const hName = (event) => { setName(event.target.value); }
	const hYear = (event) => { setYear(event.target.value); }

	const sm = (event) => {
		event.preventDefault();

		if(name === "")
		{
			toast.error("please enter movie name", { autoClose:2000 });
			rName.current.focus();
			return;
		}
		if(year === "")
		{
			toast.error("please enter movie year", { autoClose:2000 });
			rYear.current.focus();
			return;
		}

		let data = {"name":name, "year":year}
		let url = "https://be-movie-app-30dec2026.onrender.com/sm";
		axios.post(url,data)
		.then(res => {
			toast.success("movie saved");
			setName("");
			setYear("");
			rName.current.focus();
			props.onAdd();
		})
		.catch(err => {
			toast.error("create issue", {autoClose:2000});
		});

	}

	return(
		<>
			<h1> Create Page </h1>
			<ToastContainer/>
			<form onSubmit={ sm }>
				<input type="text"
					placeholder="Enter Movie Name"	
					ref = {rName}
					onChange = {hName}
					value = { name }
				/>
				<input type="number"
					placeholder="Enter Movie Year"	
					ref = {rYear}
					onChange = {hYear}
					value = { year }
				/>
				<input type="submit"
				/>				
			</form>
		</>
	);
}

export default Create;
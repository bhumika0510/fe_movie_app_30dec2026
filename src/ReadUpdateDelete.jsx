import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

function ReadUpdateDelete(props)
{
	const delMov = (_id) => {
		if(window.confirm('r uh sure ???'))
		{
			let url = "https://be-movie-app-30dec2026.onrender.com/dm";
			let d = {data : {_id}};

			axios.delete(url, d)
			.then(res => {
				toast.success("deleted");
				props.onDelete();
			})
			.catch(err => {
				toast.error("delete issue" + err);
			});
		}
	}

	const upMov = (_id) => {
		if(window.confirm('r uh sure ???'))
		{
			let url = "https://be-movie-app-30dec2026.onrender.com/um";
			let data = {_id};

			axios.put(url, data)
			.then(res => {
				toast.success("updated");
				props.onUpdate();
			})
			.catch(err => {
				toast.error("update issue" + err);
			});
		}
	}

	return(
		<>
			<h1> ReadUpdateDelete Page </h1>
			<ToastContainer/>
			<br/>
 
        	      	<table border={3}>
	                   <thead>
        	                <tr>
                	             <th> Name </th>
                	             <th> Year </th>
                	             <th> Update </th>
                	             <th> Watched </th>
	                             <th> Delete </th>                             
        	                </tr>
                	   </thead>
	                   <tbody>
        	                {
					props.info.map((e) => (
					<>
                	                  <tr>
                        	               <td>{e.name}</td>
                        	               <td>{e.year}</td>
						<td><button onClick= { () => {upMov(e._id); }}> Update </button></td>
                                                <td>{e.watched ? "✔️":"❌"}</td>
						<td><button onClick= { () => {delMov(e._id); }}> Delete </button></td>
        	                          </tr>
					</>
                	             ))
				}
	                   </tbody>
        	      </table>
			


		</>
	);
}

export default ReadUpdateDelete;
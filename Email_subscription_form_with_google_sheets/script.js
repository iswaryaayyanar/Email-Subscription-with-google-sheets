	const scriptURL = 'Your Url';
	const form = document.forms['Your_Form_Name'];
    let msg = document.getElementById('msg');

	form.addEventListener('submit', e => {
		e.preventDefault()
		fetch(scriptURL, { method: 'POST', body: new FormData(form) })
			.then(response => response.json())
			.then(response =>{
                msg.innerHTML = "Thank You For Subscriping..";
                setTimeout(()=>{
                 msg.innerHTML = "";
                },5000);
            })
			.catch(error => console.error('Error!', error.message))
	});






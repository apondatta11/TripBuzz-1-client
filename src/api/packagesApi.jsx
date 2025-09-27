export const packagesCreatedByPromise=(email,accessToken)=>{
    return fetch(`https://assignment-11-server-seven-hazel.vercel.app/packages?email=${email}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    })
    .then(res=>res.json())
}
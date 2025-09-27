// export const myBookingsPromise = (email, accessToken) => {
//     return fetch(`https://assignment-11-server-seven-hazel.vercel.app/bookings?email=${email}`, {
//         headers: {
//             'Authorization': `Bearer ${accessToken}`
//         }
//     })
//     .then(res => res.json());
// };
export const myBookingsPromise = (email) => {
    return fetch(`https://assignment-11-server-seven-hazel.vercel.app/bookings?email=${email}`)
    .then(res => res.json())
}
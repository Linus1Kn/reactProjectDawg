export async function getDogs(breed){
    const res = await fetch("https://dog.ceo/api/breed/"+ breed +"/images")
    const data = await res.json()
    return data
}
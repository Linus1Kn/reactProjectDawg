export async function getList(){
    const res = await fetch("https://dog.ceo/api/breeds/list/all")
    const data = await res.json()
    return data
}
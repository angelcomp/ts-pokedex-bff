import axios from 'axios'

export const fetchedTestData = async (id: string) => {
    const response = await axios.get(``)

    return response.data
}
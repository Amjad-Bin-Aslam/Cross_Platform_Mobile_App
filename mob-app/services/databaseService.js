import { database } from "./appwrite";


const databaseService = {
    // list documents
    async listDocument(dbId, colId) {
        try {
            const response = await database.listDocument(dbId, colId)
            return response.documents || []
        } catch (error) {
            console.error('Error fetching documents', error.message)
            return { error: error.message }
        }
    }
}


export default databaseService;
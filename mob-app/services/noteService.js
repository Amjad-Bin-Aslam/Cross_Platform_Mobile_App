import { databaseService } from './databaseService'
import { ID } from 'react-native-appwrite'

// Appwrite database and collectioin ID
const dbId = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID
const colId = process.env.EXPO_PUBLIC_APPWRITE_NOTES_COL_ID


const noteService = {
    // get notes
    async getNotes() {
        const response = await databaseService.listDocuments(dbId, colId)
        if (response.error) {
            return { error: response.error }
        }

        return { data: response }
    }
}

export default noteService;
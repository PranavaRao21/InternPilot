To deploy InternPilot to the cloud for free, you can use Vercel for the Next.js frontend, Render or Railway for the Express backend, and MongoDB Atlas for the database.

Here is a step-by-step guide:

### 1. Database: MongoDB Atlas (Free Tier)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create an account.
2. Create a new "M0 Free" cluster.
3. In Database Access, create a new Database User and save the password.
4. In Network Access, allow access from anywhere (`0.0.0.0/0`).
5. Click "Connect", choose "Connect your application", and copy the connection string. Replace `<password>` with the password you created.

### 2. Backend: Render (Free Tier)
1. Make sure your `internpilot` code is pushed to a GitHub repository.
2. Go to [Render.com](https://render.com) and sign up with GitHub.
3. Click "New" -> "Web Service" -> "Build and deploy from a Git repository".
4. Connect your GitHub repository.
5. In the settings:
   - **Root Directory**: `backend` (Important!)
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node src/index.js`
6. Expand **Advanced** and add Environment Variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string.
   - `JWT_SECRET`: Any random secure string (e.g., `my_super_secret_key_123`).
   - `OPENAI_API_KEY`: Your OpenAI API Key (optional, functions mock if omitted).
7. Click "Create Web Service". Once deployed, copy your Render URL (eg. `https://internpilot-backend.onrender.com`).

### 3. Setup Frontend for Deployment
Before deploying the frontend, update the API URLs to point to your new Render backend instead of `localhost:5000`.

In your frontend code (`frontend/src/app/...`), replace all instances of `http://localhost:5000/api/v1` with your new Render URL `https://your-render-app.onrender.com/api/v1`.

### 4. Frontend: Vercel (Free Tier)
1. Go to [Vercel.com](https://vercel.com/) and sign up with GitHub.
2. Click "Add New..." -> "Project".
3. Import your `internpilot` GitHub repository.
4. In the configuration:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend` (Click edit and select the frontend folder).
5. Click "Deploy".

Your full SaaS application will now be live on the web!

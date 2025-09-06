# 🌟 Chips Input Component (React.js)

A simple **Chips Input** component built with React.js for machine coding practice.  
This component allows users to type tags/keywords and display them as small "chips" that can be dynamically added or removed.

---

## 📌 Features

1. **Input Field**: Users can type text into an input field.  
2. **Add Chips**:  
   - Pressing the **Enter** key adds the typed text as a new chip.  
   - Empty or whitespace-only chips are ignored.  
3. **Remove Chips**:  
   - Users can delete a chip by clicking the **"X"** button next to it.  
   - If two chips have the same name, deleting one will **not affect the other**.  
4. **Horizontal Display**: Chips are displayed in a horizontal list.  
5. **Persistence**: The list of chips is maintained even after re-renders.

---

## ⚡ Important Points

- Input field should be of type `text`.  
- Delete button must be labeled **"X"**.  
- Use `onKeyDown` instead of `onKeyPress` (`onKeyPress` is deprecated).  

---

## 🛠️ Tech Stack

- **React.js** (Vite setup)  
- **CSS** for styling  

---

## 📂 Project Structure


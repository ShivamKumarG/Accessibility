import { useState } from "react";
import { useNavigate } from "react-router-dom"
import "./AccessibleForm.css"
const statesByCountry = {
    India: ["UP", "MP", "Delhi"],
    Russia: ["Moscow", "St. Petersburg"],
};
            
const AccessibleForm = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        gender: "",
        country: "",
        state: "",
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type } = e.target;

        if (name === "country") {
            setForm((prev) => ({
                ...prev,
                country: value,
                state: "",
            }));
            return;
        }


        if (name === "gender" && type === "checkbox") {
            setForm((prev) => ({ ...prev, gender: value }));
            return;
        }

        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form submitted");
         navigate("/dashboard");
        setForm({
            name: "",
            email: "",
            phone: "",
            gender: "",
            country: "",
            state: "",
        });
       
    };

    return (
        <div className="form-page">
        <form className="form" onSubmit={handleSubmit} >
            <h2>Accessible React Form</h2>

            <label htmlFor="name">Full Name</label>
            <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
            />

            <label htmlFor="email">Email</label>
            <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
            />

            <label htmlFor="phone">Phone</label>
            <input
                id="phone"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength="10"
                aria-describedby="phone-hint"
                required
            />
            <span id="phone-hint">Enter 10 digit numbers only</span>

            <fieldset required>
                <legend>Gender</legend>
                <label>
                    <input
                        type="checkbox"
                        name="gender"
                        value="Male"
                        checked={form.gender === "Male"}
                        onChange={handleChange}
                       
                    />
                    Male
                </label>
                <label>
                    <input
                        type="checkbox"
                        name="gender"
                        value="Female"
                        checked={form.gender === "Female"}
                        onChange={handleChange}
                    />
                    Female
                </label>
                <label>
                    <input
                        type="checkbox"
                        name="gender"
                        value="Other"
                        checked={form.gender === "Other"}
                        onChange={handleChange}
                    />
                    Other
                </label>
            </fieldset>

            <label htmlFor="country">Country</label>
            <select
                id="country"
                name="country"
                value={form.country}
                onChange={handleChange}
                required
            >
                <option value="">Select Country</option>
                <option value="India">India</option>
                <option value="Russia">Russia</option>
            </select>

            {form.country && (
                <>
                    <label htmlFor="state">State</label>
                    <select
                        id="state"
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select state</option>
                        {statesByCountry[form.country].map((state) => (
                            <option key={state} value={state}>
                                {state}
                            </option>
                        ))}
                    </select>
                </>
            )}

            
                <button type="submit">Submit</button>
                
        </form>
        </div>
    );
};

export default AccessibleForm;


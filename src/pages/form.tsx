import { useState } from "react";
import {z} from 'zod'
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useFieldArray, useForm } from "react-hook-form";
import TextField from '@mui/material/TextField';
import { Button, FormControlLabel, MenuItem, Radio, RadioGroup, Select } from "@mui/material";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
export default function FormPage() {
    const [name, setName] = useState("");
    const [experience, setExperience] = useState(0);
    const [description, setDescription] = useState("");
    const formValidationRules = z.object({
        name: z.string().min(2, "Name must be at least 2 characters").max(50,"Max 50 characters"),
        lastName: z.string().refine((value)=> value.length === value.trim().length, 'Last name must not have leading/trailing spaces').optional(),
        age: z.number().optional(),
        gender: z.enum(['male', 'female', 'other']).optional(),
        person: z.array(z.number()).optional(),
        date: z.date().optional(),
        mobile: z.array(z.object({
            phone: z.string().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be less than 15 digits")
        }).optional())

    })
    const { handleSubmit, register, control, getValues, formState:{errors, isValid}} = useForm({
        resolver:zodResolver(formValidationRules),
        mode: 'all',
        defaultValues: {
            name: "",
            lastName: "",
            age: 0,
            gender: 'male',
            person: [],
            date: new Date(),
            mobile: [
                {
                    phone: ''
                }
            ]

        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'mobile'
    })

    const getFormValue = () => {
        console.log(getValues());
    }

    const getParticularValue = () => {
        console.log(getValues('person'));
    }

    const getValue = (e: any) => {
        e.preventDefault();
        console.log(name, experience, description);
    }

    const onsubmit = (data: any) => {
        console.log(data);
    }

    return (
        <div className="form-page">
            <h1>Form Page</h1>
            <p className="page-subtitle">Practice building forms with React state and React Hook Form.</p>

            {/* ===== Simple Form ===== */}
            <h2 className="form-section-title">Simple Form</h2>
            <div className="form-card">
                <div className="form-preview">
                    Live Preview — Name: <strong>{name || "—"}</strong>
                </div>

                <form onSubmit={getValue}>
                    <div className="form-group">
                        <label htmlFor="simple-name">Name</label>
                        <input
                            id="simple-name"
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="simple-exp">Total Experience (years)</label>
                        <input
                            id="simple-exp"
                            type="number"
                            placeholder="Enter total experience"
                            value={experience}
                            onChange={(e) => setExperience(Number(e.target.value) || 0)}
                            max={10}
                            min={0}
                            step={0.1}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="simple-desc">Description</label>
                        <textarea
                            id="simple-desc"
                            placeholder="Describe your experience"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <label className="form-checkbox">
                        <input
                            type="checkbox"
                            name="term and condition"
                            value="T&c"
                        />
                        <span>I agree to the Terms & Conditions</span>
                    </label>

                    <div className="form-actions">
                        <button type="submit" className="form-btn-submit">Submit</button>
                        <button type="button" className="form-btn-reset" onClick={() => setName('')}>Reset</button>
                    </div>
                </form>
            </div>

            {/* ===== React Hook Form ===== */}
            <h2 className="form-section-title">React Hook Form</h2>
            <div className="form-card">
                <form onSubmit={handleSubmit(onsubmit)}>
                    <div className="form-group">
                        <label htmlFor="rhf-name">First Name</label>
                        <input
                            id="rhf-name"
                            type="text"
                            placeholder="Enter name..."
                            {...register('name')}
                        />
                    </div>

                    <div className="form-group">
                        <label>Last Name</label>
                        <div className="form-field-wrapper">
                            <Controller
                                name="lastName"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        label="Last Name"
                                        type="text"
                                        variant="outlined"
                                        size="small"
                                        error={!!errors.lastName}
                                        helperText={errors.lastName?.message}
                                        fullWidth
                                        {...field}
                                    />
                                    
                                )}
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Age</label>
                        <Controller
                            name="age"
                            control={control}
                            render={({ field }) => (
                                <input
                                    type="number"
                                    max={10}
                                    min={1}
                                    step={0.1}
                                    {...field}
                                />
                            )}
                        />

                        <Controller
                            name="date"
                            control={control}
                            render={({ field }) => (
                                <LocalizationProvider dateAdapter={AdapterDayjs} {...field}>
                                    <DemoContainer components={['DatePicker']}>
                                        <DatePicker label="Basic date picker" />
                                    </DemoContainer>
                                </LocalizationProvider>
                            )}
                        >

                        </Controller>
                    </div>

                    <div className="form-group">
                        <label>Gender</label>
                        <div className="form-radio-group">
                            <Controller
                                name="gender"
                                control={control}
                                render={({ field }) => (
                                    <RadioGroup
                                        row
                                        aria-labelledby="demo-radio-buttons-group-label"
                                        {...field}
                                    >
                                        <FormControlLabel value="female" control={<Radio />} label="Female" />
                                        <FormControlLabel value="male" control={<Radio />} label="Male" />
                                        <FormControlLabel value="other" control={<Radio />} label="Other" />
                                    </RadioGroup>
                                )}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Person (multi-select)</label>
                        <div className="form-select-wrapper">
                            <Controller
                                name="person"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        labelId="demo-simple-select-label"
                                        id="demo-simple-select"
                                        multiple={true}
                                        fullWidth
                                        size="small"
                                        displayEmpty
                                        {...field}
                                    >
                                        <MenuItem value={10}>Ten</MenuItem>
                                        <MenuItem value={20}>Twenty</MenuItem>
                                        <MenuItem value={30}>Thirty</MenuItem>
                                    </Select>
                                )}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Phone Numbers</label>
                        {fields.map((field, index) => (
                            <div key={field.id} className="dynamic-field-row">
                                <div className="form-field-wrapper">
                                    <Controller
                                        name={`mobile.${index}.phone`}
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                label={`Phone #${index + 1}`}
                                                variant="outlined"
                                                size="small"
                                                fullWidth
                                                {...field}
                                                error={!!errors.mobile?.[index]?.phone}
                                                helperText={errors.mobile?.[index]?.phone?.message}
                                            />
                                        )}
                                    />
                                </div>
                                <button type="button" className="form-btn-remove" onClick={() => remove(index)}>
                                    Remove
                                </button>
                            </div>
                        ))}
                        <div>
                            <button type="button" className="form-btn-add" onClick={() => append({ phone: '' })}>
                                + Add Phone
                            </button>
                        </div>
                    </div> 

                    <div className="form-actions">
                       
                        <Button variant="contained" type="submit" disabled={!isValid}>Submit</Button>
                    </div>
                </form>
            </div>

            {/* ===== Utility Buttons ===== */}
            <h2 className="form-section-title">Utility — useForm helpers</h2>
            <div className="form-card">
                <p className="form-preview">
                    Use these buttons to test <strong>getValues()</strong> — check the browser console for output.
                </p>
                <div className="form-utility-actions">
                    <button className="form-btn-utility" onClick={getFormValue}>Get All Values</button>
                    <button className="form-btn-utility" onClick={getParticularValue}>Get "person" Value</button>
                </div>
            </div>
        </div>
    );
}


// /home/user/Videos/Marketplace-082024-001/Frontend/pages/register.js

import { useState } from 'react';
import SignUp from '@/components/stepper/SignUp';
import OtpVerification from '@/components/stepper/OtpVerification';
import Register from '@/components/stepper/Register'

export default function RegisterPage() {
    const [step, setStep] = useState(1);

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const renderStepContent = () => {
        switch (step) {
            case 1:
                return <Register />;
            case 2:
                return <OtpVerification />;
            case 3:
                return <SignUp />;
            default:
                return null;
        }
    };

    return (
        <div>
            {/* <h1>Register</h1> */}

            {/* Stepper */}
            {/* <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <div style={step === 1 ? activeStepStyle : stepStyle}>Step 1</div>
                <div style={barStyle(step >= 2)} />
                <div style={step === 2 ? activeStepStyle : stepStyle}>Step 2</div>
                <div style={barStyle(step === 3)} />
                <div style={step === 3 ? activeStepStyle : stepStyle}>Step 3</div>
            </div> */}

            {/* <div style={progressContainerStyle}>
                <div style={{ ...progressBarStyle, width: `${(step - 1) * 50}%` }} />
            </div> */}

            {/* Step Content */}
            {renderStepContent()}

            {/* Navigation Buttons */}
            <div style={{ marginTop: '20px' }}>
                {step > 1 && <button onClick={prevStep}>Back</button>}
                {step < 3 && <button onClick={nextStep}>Next</button>}
                {step === 3 && <button onClick={() => alert('Form submitted!')}>Submit</button>}
            </div>
        </div>
    );
}

// Styles for step indicator
const stepStyle = {
    width: '100px',
    padding: '10px',
    textAlign: 'center',
    borderRadius: '5px',
    backgroundColor: '#e0e0e0',
};

const activeStepStyle = {
    ...stepStyle,
    backgroundColor: '#4caf50',
    color: 'white',
};

// Styles for connector bar between steps
const barStyle = (isActive) => ({
    width: '100px',
    height: '5px',
    backgroundColor: isActive ? '#4caf50' : '#e0e0e0',
    margin: '0 5px',
});

// Styles for progress bar container and bar
const progressContainerStyle = {
    height: '8px',
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: '5px',
    margin: '20px 0',
};

const progressBarStyle = {
    height: '100%',
    backgroundColor: '#4caf50',
    borderRadius: '5px',
};

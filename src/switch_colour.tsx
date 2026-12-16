type SwitchColourProps = {
    isOn: boolean;
    toggleLight: () => void;
};
function SwitchColour({ toggleLight, isOn }: SwitchColourProps) {
    return (

        <button
            type="button"
            className="bulb-button"
            onClick={toggleLight}
            aria-pressed={isOn}
            aria-label={isOn ? "Switch the light off" : "Switch the light on"}
        >
            <svg
                className="bulb"
                viewBox="0 0 64 96"
                width="96"
                height="144"
                aria-hidden="true"
            >
                {/* glass */}
                <path
                    className="bulb-glass"
                    d="M32 4C16 4 6 16 6 30c0 9 4 15 9 21 3 4 5 8 5 13h24c0-5 2-9 5-13 5-6 9-12 9-21C58 16 48 4 32 4z"
                />
                {/* filament */}
                <path
                    className="bulb-filament"
                    d="M26 64V44l6 8 6-8v20"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* base */}
                <rect className="bulb-base" x="20" y="68" width="24" height="6" rx="2" />
                <rect className="bulb-base" x="22" y="76" width="20" height="6" rx="2" />
                <rect className="bulb-base" x="26" y="84" width="12" height="6" rx="3" />
            </svg>
        </button>

    )

}

export default SwitchColour;
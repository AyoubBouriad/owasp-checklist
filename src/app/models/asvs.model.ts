export interface Control {
    id: string;
    title: string;
    description: string;
    level: 'L1' | 'L2' | 'L3';
    selected?: boolean;
}

export interface Category {
    id: string;
    name: string;
    controls: Control[];
}

export interface MissingControl {
    id: string;
    title: string;
    level: 'L1' | 'L2' | 'L3';
}

export interface MissingControlsPayload {
    missing_controls: MissingControl[];
}

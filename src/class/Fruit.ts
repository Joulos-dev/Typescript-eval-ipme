export class Fruit {
    private _name : string = "";
    private _description : string = "";

    constructor(name:string) {
        this._name = name;
    }

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        this._name = value;
    }

    describe():string | null{
        this._description = "Le fruit choisi est :" + this._name;
        return this._description;
    }
}
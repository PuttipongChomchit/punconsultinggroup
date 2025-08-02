
export class Project {

    key!: string;
    name!: string;
    url!: string;
    file!: File;
    //
    title = "";
    description = ""
    //
    data_now: Date | undefined;
    p_view = 0
    //
    status = 0
    type = 0
    price = ""
    rent = ""

    area = ""
    type_area = 0

    room_area = ""
    type_room_area = 0

    floor = ""
    project = ""
    //
    address = ""
    moo = ""
    road = ""
    city = ""
    amphoe = ""
    district = ""
    postal_code = ""
    google_map = ""
    //
    bedroom = ""
    bathroom = ""
    kitchen = ""
    living_room = ""
    parking = ""
    //
    air = ""
    tv = ""
    wifi = false
    //
    nearby_places = ""
}
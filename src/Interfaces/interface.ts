export type intialRouteTypeEnum = "Onboarding" | "Login" | "DrawerNavigation"
export interface UserStatusType {
    intialRoute: intialRouteTypeEnum
}

export type GenderEnum = 'male' | 'female' | 'others'
export type RelationShipStatusEnum = 'married' | 'unmarried'
export type OccupationEnum = 'job' | 'business'



export interface UserLoginParamsType {
    phone: string,
    name: string,
    type: string,
    email: string,
    location: string
}

export interface addDisputelandLord {
    propertyId: string,
    landLordName: string,
    propertyName: string
    dispute_description: string
    sendBy: string
}

export interface userOTPValidation {
  phone : number,
  otp : number
}


export interface userLoginResponseType {
    success: string,
    token: string
}

export interface UserVerifyOtp {
    phone: String,
}
export interface UserCreate {
    name: String,
 
    landLordId: string,
    profileImage:string,
    propertyAccess?: {},

    

    

}
export interface ComplaintId {
    complaintId: string,
}
export interface DisputeId {
    disputeId: string,
}
export interface Status {
    status: String,
}
export interface updateStatus {
    status: string,  // Set the desired status
    complaintId: string // Replace with actual complaint ID
}
export interface userExistsOrNotParams {
    title?: string
    appType?: string,
}
export interface getStaticContentResponse {
    success: string,
    message: string,
    data: any

}
export interface ContactDetailProps {
    title: string;
    message: string;
    imageSource: any;
    contactInfo?: string;
}

export interface IUserProfile {
    LandLord_id: string
    _id: string
    active: boolean
    adminApproval: string
    createdAt: string
    delete: boolean
    fcmToken: IFcmToken
    isBlocked: boolean
    jwtToken: string
    phone: string
    profileImage: string
    status: string
}
export interface IUserDispute {
    propertyName: string
    _id: string
    active: boolean
    landLordName: string
    dispute_description: string
    dispute_status: boolean
    delete: IFcmToken
    isBlocked: boolean
    landLordId: string
    updatedAt: string
    profileImage: string
    status: string
}
export interface Dispute {
    _id: string;
    propertyId: string;
    landLordName: string;
    propertyName: string;
    dispute_description: string;
    sendBy: string;
    dispute_status: string;
    delete: boolean;
    dispute_id: string;
    landLordId: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface IFcmToken {
    deviceToken: string
    deviceType: string
  }

  interface Location {
    type: "Point";
    coordinates: [number, number];
  }
  
  interface RentPerPerson {
    withAC: string;
    withoutAC: string;
  }
  
  interface Sharing {
    sharingType: string;
    rentPerPerson: RentPerPerson;
    deposit: string;
  }
  
  interface NearbyPlace {
    place_name: string;
    location: Location;
  }
  
  interface WardenDetails {
    warden_name: string;
    warden_phone: string;
  }


  export interface foodData {
    propertyId: string; // Property identifier
    week: string;       // Week parameter (e.g., 'Mon', 'Tue', etc.)
  }
  
  
  export interface PropertyData {
    property_logo: string;
    owner_name: string;
    owner_phone: string;
    property_name: string;
    property_type: string;
    address: string;
    location: Location;
    building: string;
    sharing: Sharing[];
    availableAmenities: string[];
    rooms_in_hostel: string;
    hostel_transpotation: string;
    lock_in_period: string;
    near_by_places: NearbyPlace[];
    warden_details: WardenDetails;
    food_menu: string;
    property_images: string[];
    property_videos: string[];
    uploded_document: string[];
    description: string;
  }
  export interface addUserAndAssignProperty{
    name:string,
    phone:string,
    propertyId:string,
    landlordId:string,
    sharingTypeId:string,
    selectedRoomDetailID:string
  }
  
  

  export interface IFoodItem {
    label?: 'Breakfast' | 'Lunch' | 'Dinner';
    startTime?:string;
    endTime?:string;
    foodItem?: Array<string> | [];
  }

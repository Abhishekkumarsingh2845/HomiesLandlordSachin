export type intialRouteTypeEnum = "Onboarding" | "Login" | "DrawerNavigation"
export interface UserStatusType {
    intialRoute: intialRouteTypeEnum
}

export type GenderEnum = 'male' | 'female' | 'others'
export type RelationShipStatusEnum = 'married' | 'unmarried'
export type OccupationEnum = 'job' | 'business'



export interface UserLoginParamsType {
    phone: string,
    name:string,
    type:string,
    email:string,
    location:string
}


export interface userLoginResponseType {
    success: string,
    token : string
}

export interface UserVerifyOtp {
    phone: String,
}
export interface UserCreate {
    name: String,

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
  
  export interface IFcmToken {
    deviceToken: string
    deviceType: string
  }
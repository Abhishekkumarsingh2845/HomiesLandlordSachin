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

export interface userLoginResponseType {
    success: string,
    token: string
}

export interface UserVerifyOtp {
    phone: String,
}
export interface UserCreate {
    name: String,
    phone?: string
    propertyAccess?: {}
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